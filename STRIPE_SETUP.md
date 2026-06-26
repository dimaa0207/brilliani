# Setting up payments (Stripe) — your part

The checkout code is done. To take real card payments, connect your own Stripe
account to your Netlify site. Do this **after** the new code is pushed and live.

Work in **test mode** first (fake cards, no real money). Switch to live only when
you have real products, prices, and photos.

---

## 1. Create a Stripe account
1. Go to **stripe.com** and sign up.
2. You have a registered UK company (BRILANI LTD) — use those business details and a
   bank account for payouts when asked.
3. Keep the dashboard on **Test mode** (toggle near the top-right) for now.

## 2. Get your secret key
1. In Stripe: **Developers → API keys**.
2. Copy the **Secret key** starting with `sk_test_…`
3. Treat it like a password. Never put it in the code or share it.

## 3. Add the key to Netlify
1. Open your site on **netlify.com**.
2. Go to **Site configuration → Environment variables → Add a variable**.
3. Key: `STRIPE_SECRET_KEY`  ·  Value: paste your `sk_test_…` key  ·  Save.
4. Go to **Deploys → Trigger deploy → Deploy site** so the key takes effect.

## 4. Test it
1. Open your live site, add an item, click **Оформити замовлення**.
2. On Stripe's secure page, pay with the test card:
   - Number `4242 4242 4242 4242`, any future expiry, any CVC, any postcode.
3. You return to the **Дякуємо** page and the cart clears.

If you see a **currency** error: a UK Stripe account may not be able to charge UAH.
Open `netlify/functions/create-checkout-session.js`, change
`const CURRENCY = 'uah'` to `'gbp'` or `'eur'`, then push.

## 5. Go live (later, when the shop is real)
1. Switch Stripe to **Live mode**, finish activation (ID + bank).
2. Copy the **live** secret key (`sk_live_…`).
3. In Netlify, update `STRIPE_SECRET_KEY` with the live key, redeploy.

---

### Honest limitations
- Checkout runs on the **deployed Netlify site**, not on `npm run dev` locally. Expected.
- For production, validate prices on the server instead of trusting the browser
  (there's a comment in the function marking where). I can harden this near go-live.
- Shipping/tax aren't calculated yet — Stripe collects the address; add shipping rates
  in Stripe or in the function later.
