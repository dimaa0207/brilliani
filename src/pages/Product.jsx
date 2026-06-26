import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Truck, RefreshCw, Lock } from 'lucide-react';
import { bySlug, catName } from '../data/products';
import { useStore, formatPrice } from '../context/StoreContext';
import useTitle from '../hooks/useTitle';

const sizes = ['XS', 'S', 'M', 'L', 'XL'];

export default function Product() {
  const { slug } = useParams();
  const product = bySlug(slug);
  const { addToCart, toggleWishlist, inWishlist } = useStore();
  const navigate = useNavigate();
  const [size, setSize] = useState('S');
  const [qty, setQty] = useState(1);
  useTitle(product ? product.name : 'Товар');

  if (!product) {
    return (
      <div className="mx-auto max-w-site px-6 py-24 text-center">
        <h1 className="font-display text-3xl">Товар не знайдено</h1>
        <Link to="/shop" className="btn-outline mt-6">До каталогу</Link>
      </div>
    );
  }

  const onSale = Boolean(product.salePrice);
  const add = () => addToCart({ ...product, size, qty });
  const buyNow = () => { add(); navigate('/cart'); };

  return (
    <div className="mx-auto max-w-site px-6 py-14">
      <nav className="mb-6 text-[12px] uppercase tracking-[0.14em] text-muted">
        <Link to="/" className="hover:text-ink">Головна</Link> /{' '}
        <Link to={`/category/${product.category}`} className="hover:text-ink">{catName(product.category)}</Link> /{' '}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="grid grid-cols-1 gap-3">
          <div className="aspect-[3/4] bg-sand">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          </div>
          {product.hover && (
            <div className="aspect-[3/4] bg-sand">
              <img src={product.hover} alt={`${product.name} — інший ракурс`} className="h-full w-full object-cover" />
            </div>
          )}
        </div>

        <div className="md:py-6">
          <h1 className="font-display text-4xl leading-tight">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3 text-xl">
            {onSale ? (
              <>
                <span className="text-muted line-through">{formatPrice(product.price)}</span>
                <span className="text-sale">{formatPrice(product.salePrice)}</span>
              </>
            ) : (
              <span>{formatPrice(product.price)}</span>
            )}
          </div>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            Преміальний крій із контрольованою якістю тканини. Додайте власний опис товару, склад і
            рекомендації з догляду пізніше.
          </p>

          <div className="mt-8">
            <p className="eyebrow mb-3">Розмір</p>
            <div className="flex gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  aria-pressed={size === s}
                  className={`h-11 w-11 border text-sm transition-colors ${size === s ? 'border-ink bg-ink text-ivory' : 'border-line text-ink hover:border-ink'}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex border border-line">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Менше" className="px-4 py-2.5 text-muted hover:text-ink">−</button>
              <span className="grid w-10 place-items-center text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Більше" className="px-4 py-2.5 text-muted hover:text-ink">+</button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button className="btn" onClick={buyNow}>Купити зараз</button>
            <button className="btn-outline" onClick={add}>Додати в кошик</button>
            <button className="btn-outline" onClick={() => toggleWishlist(product)}>
              {inWishlist(product.id) ? 'У бажаному' : 'У бажане'}
            </button>
          </div>

          {/* CRO C2: trust signals beside the buy button */}
          <div className="mt-8 space-y-2 border-t border-line pt-6 text-[13px] text-muted">
            <p className="flex items-center gap-2"><Truck className="h-4 w-4 text-mauve" /> Доставка Україною за 1–3 дні</p>
            <p className="flex items-center gap-2"><RefreshCw className="h-4 w-4 text-mauve" /> 14 днів на обмін і повернення</p>
            <p className="flex items-center gap-2"><Lock className="h-4 w-4 text-mauve" /> Захищена оплата</p>
          </div>
        </div>
      </div>
    </div>
  );
}
