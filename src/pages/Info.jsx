import { Link } from 'react-router-dom';
import useTitle from '../hooks/useTitle';

export default function Info({ title = 'Інформація' }) {
  useTitle(title);
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="eyebrow mb-3">BRILLANI</p>
      <h1 className="font-display text-5xl">{title}</h1>
      <p className="mt-6 leading-relaxed text-muted">
        Ця сторінка ще в розробці. Ми наповнимо її змістом на наступному етапі —
        додамо текст, зображення та потрібні деталі.
      </p>
      <Link to="/" className="btn-outline mt-8">На головну</Link>
    </div>
  );
}
