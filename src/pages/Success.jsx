import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import useTitle from '../hooks/useTitle';

export default function Success() {
  const { clearCart } = useStore();
  useTitle('Дякуємо за замовлення');

  useEffect(() => {
    clearCart(); // empty the basket after a completed payment
  }, [clearCart]);

  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <CheckCircle className="mx-auto h-14 w-14 text-mauve" strokeWidth={1.3} />
      <h1 className="mt-6 font-display text-5xl">Дякуємо!</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Ваше замовлення прийнято. Ми надішлемо підтвердження на email та звʼяжемося щодо доставки.
      </p>
      <Link to="/shop" className="btn mt-8">Продовжити покупки</Link>
    </div>
  );
}
