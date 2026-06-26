import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useStore, formatPrice } from '../context/StoreContext';

export default function ProductCard({ product, onQuickView }) {
  const { toggleWishlist, inWishlist, addToCart } = useStore();
  const [hovered, setHovered] = useState(false);
  const onSale = Boolean(product.salePrice);
  const discount = onSale ? Math.round((1 - product.salePrice / product.price) * 100) : 0;
  const liked = inWishlist(product.id);

  return (
    <div
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/product/${product.slug}`} className="block relative overflow-hidden bg-sand">
        <div className="aspect-[3/4] w-full">
          <img
            src={hovered && product.hover ? product.hover : product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>

        {onSale && (
          <span className="absolute left-0 top-3 bg-sale text-ivory text-[11px] tracking-[0.1em] px-2.5 py-1">
            -{discount}%
          </span>
        )}

        {/* Action rail: always visible on touch (<md), fades in on hover for desktop.
            Fixes audit F1 where these were unreachable on phones. */}
        <div className="absolute right-3 top-3 flex flex-col gap-2 transition-all duration-300 md:opacity-0 md:translate-x-2 md:group-hover:opacity-100 md:group-hover:translate-x-0">
          <IconButton
            label={liked ? 'Прибрати з бажаного' : 'Додати в бажане'}
            active={liked}
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
          >
            <Heart className="h-4 w-4" fill={liked ? 'currentColor' : 'none'} />
          </IconButton>
          <IconButton label="Швидкий перегляд" onClick={(e) => { e.preventDefault(); onQuickView?.(product); }}>
            <Eye className="h-4 w-4" />
          </IconButton>
        </div>
      </Link>

      <div className="pt-4 text-center">
        <Link to={`/product/${product.slug}`} className="font-display text-[19px] leading-snug text-ink hover:text-mauve transition-colors">
          {product.name}
        </Link>
        <div className="mt-1.5 flex items-center justify-center gap-2 text-[14px]">
          {onSale ? (
            <>
              <span className="text-muted line-through">{formatPrice(product.price)}</span>
              <span className="text-sale">{formatPrice(product.salePrice)}</span>
            </>
          ) : (
            <span className="text-ink">{formatPrice(product.price)}</span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          className="mt-3 min-h-[44px] w-full border border-line text-[11px] uppercase tracking-label text-ink transition-colors hover:bg-ink hover:text-ivory"
        >
          Додати в кошик
        </button>
      </div>
    </div>
  );
}

function IconButton({ children, label, onClick, active }) {
  return (
    <button
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center bg-ivory/95 backdrop-blur border border-line transition-colors hover:bg-ink hover:text-ivory ${active ? 'text-mauve' : 'text-ink'}`}
    >
      {children}
    </button>
  );
}
