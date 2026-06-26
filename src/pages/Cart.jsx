import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ShieldCheck, Lock } from 'lucide-react';
import { useStore, formatPrice } from '../context/StoreContext';
import useTitle from '../hooks/useTitle';

export default function Cart() {
  const { cart, setQty, removeFromCart, cartTotal } = useStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useTitle('Кошик');

  const checkout = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          origin: window.location.origin,
          items: cart.map((i) => ({
            name: i.name,
            price: i.salePrice || i.price,
            qty: i.qty,
            size: i.size,
            image: i.image,
          })),
        }),
      });
      if (!res.ok) throw new Error('checkout_unavailable');
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url; // go to Stripe's secure page
      } else {
        throw new Error(data.error || 'checkout_failed');
      }
    } catch (e) {
      // Local `npm run dev` has no serverless function — payment works on the
      // deployed Netlify site only.
      setError('Оплата працює на опублікованому сайті. Локально вона недоступна.');
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-site px-6 py-24 text-center">
        <h1 className="font-display text-4xl">Ваш кошик порожній</h1>
        <p className="mt-3 text-muted">Продовжуйте, поповнюйте його тим, що вам подобається.</p>
        <Link to="/shop" className="btn mt-8">Почати покупки</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-site px-6 py-14">
      <h1 className="mb-10 font-display text-5xl">Кошик</h1>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <ul className="divide-y divide-line border-y border-line">
          {cart.map((item) => (
            <li key={item.line} className="flex gap-4 py-5">
              <Link to={`/product/${item.slug}`} className="h-28 w-20 shrink-0 bg-sand">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link to={`/product/${item.slug}`} className="font-display text-xl hover:text-mauve">{item.name}</Link>
                    {item.size && <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-muted">Розмір: {item.size}</p>}
                  </div>
                  <button onClick={() => removeFromCart(item.line)} aria-label="Видалити" className="text-muted hover:text-sale">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex border border-line">
                    <button onClick={() => setQty(item.line, item.qty - 1)} aria-label="Менше" className="px-3 py-1.5 text-muted hover:text-ink">−</button>
                    <span className="grid w-9 place-items-center text-sm">{item.qty}</span>
                    <button onClick={() => setQty(item.line, item.qty + 1)} aria-label="Більше" className="px-3 py-1.5 text-muted hover:text-ink">+</button>
                  </div>
                  <span className="text-sm">{formatPrice((item.salePrice || item.price) * item.qty)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit border border-line p-6">
          <p className="eyebrow mb-4">Разом</p>
          <div className="flex items-center justify-between border-b border-line pb-4 text-sm">
            <span className="text-muted">Сума</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <div className="mt-4 flex items-center justify-between font-display text-2xl">
            <span>До сплати</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>

          <button onClick={checkout} disabled={loading} className="btn mt-6 w-full disabled:opacity-60">
            {loading ? 'Зачекайте…' : 'Оформити замовлення'}
          </button>
          {error && <p className="mt-3 text-center text-[12px] text-sale">{error}</p>}

          {/* CRO C2: trust signals right at the point of payment */}
          <div className="mt-5 space-y-2 text-[12px] text-muted">
            <p className="flex items-center gap-2"><Lock className="h-3.5 w-3.5" /> Захищена оплата через Stripe</p>
            <p className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5" /> Обмін і повернення — 14 днів</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
