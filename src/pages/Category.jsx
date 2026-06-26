import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { byCategory, catName } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import useTitle from '../hooks/useTitle';

export default function Category() {
  const { slug } = useParams();
  const [quickView, setQuickView] = useState(null);
  useTitle(catName(slug));
  const list = byCategory(slug);

  return (
    <div className="mx-auto max-w-site px-6 py-14">
      <nav className="mb-6 text-[12px] uppercase tracking-[0.14em] text-muted">
        <Link to="/" className="hover:text-ink">Головна</Link> / <Link to="/shop" className="hover:text-ink">Каталог</Link> /{' '}
        <span className="text-ink">{catName(slug)}</span>
      </nav>
      <h1 className="mb-10 font-display text-5xl">{catName(slug)}</h1>

      {list.length === 0 ? (
        <p className="text-muted">У цій категорії поки немає товарів.</p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
          ))}
        </div>
      )}

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
