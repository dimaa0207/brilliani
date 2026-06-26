import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useStore, formatPrice } from '../context/StoreContext';

export default function Cart() {
  const { cart, setQty, removeFromCart, cartTotal } = useStore();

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
            <li key={item.id} className="flex gap-4 py-5">
              <Link to={`/product/${item.slug}`} className="h-28 w-20 shrink-0 bg-sand">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link to={`/product/${item.slug}`} className="font-display text-xl hover:text-mauve">{item.name}</Link>
                    {item.size && <p className="mt-1 text-[12px] uppercase tracking-[0.12em] text-muted">Розмір: {item.size}</p>}
                  </div>
                  <button onClick={() => removeFromCart(item.id)} aria-label="Видалити" className="text-muted hover:text-sale">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex border border-line">
                    <button onClick={() => setQty(item.id, item.qty - 1)} className="px-3 py-1.5 text-muted hover:text-ink">−</button>
                    <span className="grid w-9 place-items-center text-sm">{item.qty}</span>
                    <button onClick={() => setQty(item.id, item.qty + 1)} className="px-3 py-1.5 text-muted hover:text-ink">+</button>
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
          <button className="btn mt-6 w-full">Оформити замовлення</button>
          <p className="mt-3 text-center text-[11px] text-muted">Оплата підключається на наступному етапі.</p>
        </aside>
      </div>
    </div>
  );
}
