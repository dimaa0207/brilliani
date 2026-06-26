import { Link } from 'react-router-dom';
import { Instagram, Facebook, Send } from 'lucide-react';
import { categories } from '../data/products';

export default function Footer() {
  return (
    <footer className="mt-24 bg-ink text-ivory">
      <div className="mx-auto grid max-w-site grid-cols-1 gap-10 px-6 py-16 md:grid-cols-4">
        <div>
          <p className="eyebrow mb-4 text-ivory/60">Контакти</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            <li><a href="tel:+380000000000" className="hover:text-ivory">+38 (000) 000-00-00</a></li>
            <li><a href="mailto:hello@brillani.com" className="hover:text-ivory">hello@brillani.com</a></li>
            <li>Україна</li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">Наш магазин</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            <li><Link to="/about" className="hover:text-ivory">Про нас</Link></li>
            <li><Link to="/delivery" className="hover:text-ivory">Доставка та оплата</Link></li>
            <li><Link to="/returns" className="hover:text-ivory">Повернення та обмін</Link></li>
            <li><Link to="/about" className="hover:text-ivory">Політика конфіденційності</Link></li>
            <li><Link to="/about" className="hover:text-ivory">Контакти</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">Категорії</p>
          <ul className="space-y-2 text-sm text-ivory/80">
            {categories.slice(0, 7).map((c) => (
              <li key={c.slug}><Link to={`/category/${c.slug}`} className="hover:text-ivory">{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-4 text-ivory/60">Розсилка</p>
          <p className="mb-4 text-sm text-ivory/70">Отримуйте нові колекції першими.</p>
          <div className="flex border border-ivory/30">
            <input
              type="email"
              placeholder="Ваш email"
              className="w-full bg-transparent px-3 py-2.5 text-sm placeholder-ivory/40 outline-none"
            />
            <button className="bg-ivory px-4 text-[11px] uppercase tracking-[0.12em] text-ink hover:bg-mauve hover:text-ivory transition-colors">
              →
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-site flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-ivory/60 md:flex-row">
          <div className="flex items-center gap-4">
            <a href="https://instagram.com" aria-label="Instagram" className="hover:text-ivory"><Instagram className="h-4 w-4" /></a>
            <a href="https://facebook.com" aria-label="Facebook" className="hover:text-ivory"><Facebook className="h-4 w-4" /></a>
            <a href="https://t.me" aria-label="Telegram" className="hover:text-ivory"><Send className="h-4 w-4" /></a>
          </div>
          <p className="tracking-[0.12em]">© 2026 BRILLANI</p>
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-ivory/40">
            <span className="border border-ivory/20 px-2 py-1">Visa</span>
            <span className="border border-ivory/20 px-2 py-1">Mastercard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
