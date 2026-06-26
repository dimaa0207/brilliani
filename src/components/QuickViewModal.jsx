import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore, formatPrice } from '../context/StoreContext';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart, toggleWishlist, inWishlist } = useStore();

  useEffect(() => {
    if (!product) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;
  const onSale = Boolean(product.salePrice);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink/50" onClick={onClose} />
      <div className="relative z-10 grid w-full max-w-3xl grid-cols-1 bg-ivory md:grid-cols-2">
        <button
          aria-label="Закрити"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center bg-ivory/90 border border-line hover:bg-ink hover:text-ivory transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="aspect-[3/4] bg-sand">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-4 p-8">
          <h3 className="font-display text-3xl leading-tight">{product.name}</h3>
          <div className="flex items-center gap-3 text-lg">
            {onSale ? (
              <>
                <span className="text-muted line-through">{formatPrice(product.price)}</span>
                <span className="text-sale">{formatPrice(product.salePrice)}</span>
              </>
            ) : (
              <span>{formatPrice(product.price)}</span>
            )}
          </div>
          <p className="text-sm leading-relaxed text-muted">
            Преміальний крій із контрольованою якістю тканини. Опис товару зʼявиться тут — додайте власний текст пізніше.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button className="btn" onClick={() => { addToCart(product); onClose(); }}>Додати в кошик</button>
            <button className="btn-outline" onClick={() => toggleWishlist(product)}>
              {inWishlist(product.id) ? 'У бажаному' : 'У бажане'}
            </button>
          </div>
          <Link to={`/product/${product.slug}`} onClick={onClose} className="text-[11px] uppercase tracking-label text-muted hover:text-ink transition-colors">
            Детальніше про товар →
          </Link>
        </div>
      </div>
    </div>
  );
}
