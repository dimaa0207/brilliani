// Netlify serverless function: creates a secure Stripe Checkout session.
// Runs ONLY on the server — your secret key never reaches the browser.
//
// Setup (see STRIPE_SETUP.md):
//   1. Add STRIPE_SECRET_KEY in Netlify → Site configuration → Environment variables
//   2. Use a TEST key (sk_test_...) until you have real products + photos.
//
// NOTE: currency. A UK Stripe account may not be able to charge UAH.
// If checkout errors on currency, change CURRENCY below to 'gbp' or 'eur'.
import Stripe from 'stripe';

const CURRENCY = 'uah';

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return { statusCode: 500, body: JSON.stringify({ error: 'Stripe key not configured. Add STRIPE_SECRET_KEY in Netlify settings.' }) };
  }

  const stripe = new Stripe(key);

  try {
    const { items, origin } = JSON.parse(event.body || '{}');
    if (!Array.isArray(items) || items.length === 0) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Cart is empty.' }) };
    }

    // For production you should re-check prices server-side against a trusted
    // source rather than trusting the amounts sent by the browser.
    const line_items = items.map((it) => ({
      quantity: Math.max(1, Number(it.qty) || 1),
      price_data: {
        currency: CURRENCY,
        unit_amount: Math.round(Number(it.price) * 100), // amount in kopiyky
        product_data: {
          name: it.name + (it.size ? ` (розмір ${it.size})` : ''),
          images: it.image ? [it.image] : [],
        },
      },
    }));

    const base = origin || '';
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      success_url: `${base}/success`,
      cancel_url: `${base}/cart`,
      shipping_address_collection: { allowed_countries: ['UA', 'GB'] },
    });

    return { statusCode: 200, body: JSON.stringify({ url: session.url }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err.message || 'Checkout failed.' }) };
  }
};
