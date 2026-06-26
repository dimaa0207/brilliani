import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { categories, collections } from '../data/products';
import { useStore } from '../context/StoreContext';

export default function Header() {
  const { cartCount, wishlistCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between px-6 py-4">
        {/* left: mobile menu + desktop nav */}
        <div className="flex flex-1 items-center">
          <button className="md:hidden" aria-label="Меню" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </button>
          <nav className="hidden items-center gap-7 md:flex">
            <NavItem to="/">Головна</NavItem>
            <div
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <NavLink to="/shop" className="flex items-center gap-1 text-[12px] uppercase tracking-[0.16em] text-ink hover:text-mauve transition-colors">
                Каталог <ChevronDown className="h-3.5 w-3.5" />
              </NavLink>
              {catOpen && <MegaMenu />}
            </div>
            <NavItem to="/shop">Хіти продажу</NavItem>
            <NavItem to="/about">Інформація</NavItem>
          </nav>
        </div>

        {/* center: wordmark */}
        <Link to="/" className="flex-1 text-center">
          <span className="font-display text-[28px] leading-none tracking-[0.3em] text-ink">BRILLANI</span>
        </Link>

        {/* right: actions */}
        <div className="flex flex-1 items-center justify-end gap-5">
          <button aria-label="Пошук" className="hover:text-mauve transition-colors"><Search className="h-5 w-5" /></button>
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
    </header>
  );
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-[12px] uppercase tracking-[0.16em] transition-colors ${isActive ? 'text-mauve' : 'text-ink hover:text-mauve'}`
      }
    >
      {children}
    </NavLink>
  );
}

function Badge({ children }) {
  return (
    <span className="absolute -right-2 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-mauve px-1 text-[10px] text-ivory">
      {children}
    </span>
  );
}

function MegaMenu() {
  return (
    <div className="absolute left-0 top-full w-[640px] border border-line bg-ivory p-6 shadow-sm">
      <div className="grid grid-cols-[1fr_1fr_auto] gap-6">
        <div>
          <p className="eyebrow mb-3">Категорії</p>
          <ul className="space-y-2">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="text-sm text-ink hover:text-mauve transition-colors">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3">&nbsp;</p>
          <ul className="space-y-2">
            {categories.slice(6).map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="text-sm text-ink hover:text-mauve transition-colors">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="w-40">
          <p className="eyebrow mb-3">Колекції</p>
          <ul className="space-y-2">
            {collections.map((col) => (
              <li key={col.slug}>
                <Link to="/shop" className="font-display text-lg text-ink hover:text-mauve transition-colors">{col.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function MobileDrawer({ onClose }) {
  const [showCats, setShowCats] = useState(false);
  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />
      <div className="absolute left-0 top-0 h-full w-[82%] max-w-sm overflow-y-auto bg-ivory p-6">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-display text-xl tracking-[0.3em]">BRILLANI</span>
          <button aria-label="Закрити" onClick={onClose}><X className="h-5 w-5" /></button>
        </div>
        <nav className="space-y-4 text-[13px] uppercase tracking-[0.16em]">
          <Link to="/" onClick={onClose} className="block">Головна</Link>
          <button onClick={() => setShowCats((v) => !v)} className="flex w-full items-center justify-between">
            Каталог <ChevronDown className={`h-4 w-4 transition-transform ${showCats ? 'rotate-180' : ''}`} />
          </button>
          {showCats && (
            <ul className="space-y-2 border-l border-line pl-4 normal-case tracking-normal">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link to={`/category/${c.slug}`} onClick={onClose} className="block text-sm text-muted hover:text-ink">{c.name}</Link>
                </li>
              ))}
            </ul>
          )}
          <Link to="/shop" onClick={onClose} className="block">Хіти продажу</Link>
          <Link to="/about" onClick={onClose} className="block">Інформація</Link>
        </nav>
      </div>
    </div>
  );
}
