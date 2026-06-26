import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import useTitle from '../hooks/useTitle';

export default function Wishlist() {
  const { wishlist } = useStore();
  const [quickView, setQuickView] = useState(null);
  useTitle('Бажане');

  if (wishlist.length === 0) {
    return (
      <div className="mx-auto max-w-site px-6 py-24 text-center">
        <h1 className="font-display text-4xl">Список бажань порожній</h1>
        <p className="mt-3 text-muted">Додавайте улюблені речі, щоб не загубити їх.</p>
        <Link to="/shop" className="btn mt-8">До каталогу</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-site px-6 py-14">
      <h1 className="mb-10 font-display text-5xl">Бажане</h1>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
        {wishlist.map((p) => (
          <ProductCard key={p.id} product={p} onQuickView={setQuickView} />
        ))}
      </div>
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </div>
  );
}
