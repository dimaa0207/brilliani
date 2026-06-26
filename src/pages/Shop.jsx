import { useState } from 'react';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import useTitle from '../hooks/useTitle';

export default function Shop() {
  const [cat, setCat] = useState('all');
  const [quickView, setQuickView] = useState(null);
  useTitle('Магазин');
  const list = cat === 'all' ? products : products.filter((p) => p.category === cat);

  return (
    <div className="mx-auto max-w-site px-6 py-14">
      <header className="mb-10 text-center">
        <p className="eyebrow mb-3">Каталог</p>
        <h1 className="font-display text-5xl">Магазин</h1>
      </header>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[220px_1fr]">
        <aside>
          <p className="eyebrow mb-4">Категорії</p>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => setCat('all')} className={cat === 'all' ? 'text-mauve' : 'text-muted hover:text-ink'}>
                Усі товари
              </button>
            </li>
            {categories.map((c) => (
              <li key={c.slug}>
                <button onClick={() => setCat(c.slug)} className={cat === c.slug ? 'text-mauve' : 'text-muted hover:text-ink'}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
          ))}
        </div>
      </div>

      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
