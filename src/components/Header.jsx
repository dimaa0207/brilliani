import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { categories, collections, products } from '../data/products';
import { useStore, formatPrice } from '../context/StoreContext';

export default function Header() {
  const { cartCount, wishlistCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between px-6 py-4">
        <div className="flex flex-1 items-center">
          <button className="md:hidden" aria-label="Відкрити меню" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <nav className="hidden items-center gap-7 md:flex">
            <NavItem to="/">Головна</NavItem>
            <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
              <NavLink to="/shop" className="flex items-center gap-1 text-[12px] uppercase tracking-[0.16em] text-ink hover:text-mauve transition-colors">
                Каталог <ChevronDown className="h-3.5 w-3.5" />
              </NavLink>
              {catOpen && <MegaMenu onPick={() => setCatOpen(false)} />}
            </div>
            <NavItem to="/shop">Хіти продажу</NavItem>
            <NavItem to="/about">Інформація</NavItem>
          </nav>
        </div>

        <Link to="/" className="flex-1 text-center" aria-label="BRILLANI — головна">
          <span className="font-display text-[26px] leading-none tracking-[0.3em] text-ink sm:text-[28px]">BRILLANI</span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-4 sm:gap-5">
          <button aria-label="Пошук" onClick={() => setSearchOpen(true)} className="hover:text-mauve transition-colors"><Search className="h-5 w-5" /></button>
          <Link to="/wishlist" aria-label="Бажане" className="relative hover:text-mauve transition-colors">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && <Badge>{wishlistCount}</Badge>}
          </Link>
          <Link to="/cart" aria-label="Кошик" className="relative hover:text-mauve transition-colors">
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && <Badge>{cartCount}</Badge>}
          </Link>
        </div>
      </div>

      {mobileOpen && <MobileDrawer onClose={() => setMobileOpen(false)} />}
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </header>
  );
}

function NavItem({ to, children }) {
  return (
    <NavLink to={to} className={({ isActive }) => `text-[12px] uppercase tracking-[0.16em] transition-colors ${isActive ? 'text-mauve' : 'text-ink hover:text-mauve'}`}>
      {children}
    </NavLink>
  );
}

function Badge({ children }) {
  return (
    <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-mauve px-1 text-[10px] text-ivory">{children}</span>
  );
}

function MegaMenu({ onPick }) {
  // max-w + viewport guard so it never causes horizontal scroll (audit fix L1).
  return (
    <div className="absolute left-0 top-full z-50 w-[min(640px,90vw)] border border-line bg-ivory p-6 shadow-sm">
      <div className="grid grid-cols-2 gap-6 md:grid-cols-[1fr_1fr_auto]">
        <div>
          <p className="eyebrow mb-3">Категорії</p>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}><Link onClick={onPick} to={`/category/${c.slug}`} className="text-sm text-ink hover:text-mauve transition-colors">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">&nbsp;</p>
          <ul className="space-y-2">
            {categories.slice(6).map((c) => (
              <li key={c.slug}><Link onClick={onPick} to={`/category/${c.slug}`} className="text-sm text-ink hover:text-mauve transition-colors">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:w-40">
          <p className="eyebrow mb-3">Колекції</p>
          <ul className="space-y-2">
            {collections.map((col) => (
              <li key={col.slug}><Link onClick={onPick} to="/shop" className="font-display text-lg text-ink hover:text-mauve transition-colors">{col.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function SearchOverlay({ onClose }) {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products.filter((p) => p.name.toLowerCase().includes(term)).slice(0, 6);
  }, [q]);

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="absolute left-1/2 top-24 w-[min(560px,92vw)] -translate-x-1/2 bg-ivory p-5 shadow-lg">
        <div className="flex items-center gap-3 border-b border-line pb-3">
          <Search className="h-5 w-5 text-muted" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Пошук товарів…"
            className="w-full bg-transparent text-sm outline-none placeholder-muted"
          />
          <button aria-label="Закрити пошук" onClick={onClose}><X className="h-5 w-5 text-muted hover:text-ink" /></button>
        </div>
        {q.trim() && (
          <ul className="mt-3 max-h-80 overflow-auto">
            {results.length === 0 && <li className="px-1 py-3 text-sm text-muted">Нічого не знайдено.</li>}
            {results.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => { navigate(`/product/${p.slug}`); onClose(); }}
                  className="flex w-full items-center gap-3 px-1 py-2 text-left hover:bg-sand"
                >
                  <img src={p.image} alt="" className="h-14 w-11 object-cover" />
                  <span className="flex-1 text-sm text-ink">{p.name}</span>
                  <span className="text-sm text-muted">{formatPrice(p.salePrice || p.price)}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function MobileDrawer({ onClose }) {
  const [showCats, setShowCats] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="absolute left-0 top-0 flex h-full w-[82%] max-w-sm flex-col overflow-y-auto bg-ivory p-6">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-display text-xl tracking-[0.3em]">BRILLANI</span>
          <button aria-label="Закрити меню" onClick={onClose}><X className="h-5 w-5" /></button>
        </div>
        <nav className="space-y-4 text-[13px] uppercase tracking-[0.16em]">
          <Link to="/" onClick={onClose} className="block">Головна</Link>
          <button onClick={() => setShowCats((v) => !v)} className="flex w-full items-center justify-between">
            Каталог <ChevronDown className={`h-4 w-4 transition-transform ${showCats ? 'rotate-180' : ''}`} />
          </button>
          {showCats && (
            <ul className="space-y-2 border-l border-line pl-4 normal-case tracking-normal">
              {categories.map((c) => (
                <li key={c.slug}><Link to={`/category/${c.slug}`} onClick={onClose} className="block text-sm text-muted hover:text-ink">{c.name}</Link></li>
              ))}
            </ul>
          )}
          <Link to="/shop" onClick={onClose} className="block">Хіти продажу</Link>
          <Link to="/about" onClick={onClose} className="block">Інформація</Link>
        </nav>
        <div className="mt-auto border-t border-line pt-6 text-sm text-muted">
          <a href="tel:+380000000000" className="block hover:text-ink">+38 (000) 000-00-00</a>
          <a href="mailto:hello@brillani.com" className="block hover:text-ink">hello@brillani.com</a>
        </div>
      </div>
    </div>
  );
}
