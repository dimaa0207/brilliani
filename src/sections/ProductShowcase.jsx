import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { byTag } from '../data/products';

const tabs = [
  { key: 'bestseller', label: 'Хіти продажу' },
  { key: 'new', label: 'Новинки' },
  { key: 'favourite', label: 'Фаворити сезону' },
];

export default function ProductShowcase({ onQuickView }) {
  const [active, setActive] = useState('bestseller');
  const items = byTag(active).slice(0, 8);

  return (
    <section className="mx-auto max-w-site px-6 py-20">
      <div className="reveal mb-10 flex flex-col items-center gap-6">
        <h2 className="font-display text-4xl text-center">Обрані образи</h2>
        <div className="flex flex-wrap justify-center gap-6">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`pb-1 text-[12px] uppercase tracking-[0.16em] transition-colors ${
                active === t.key ? 'border-b border-ink text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} onQuickView={onQuickView} />
        ))}
      </div>
    </section>
  );
}
