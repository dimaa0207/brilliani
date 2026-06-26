import { Instagram, Facebook, Send } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="hidden bg-sand text-ink md:block">
      <div className="mx-auto flex max-w-site items-center justify-between px-6 py-2 text-[12px]">
        <div className="flex items-center gap-3 text-muted">
          <a href="https://instagram.com" aria-label="Instagram" className="hover:text-ink transition-colors"><Instagram className="h-4 w-4" /></a>
          <a href="https://facebook.com" aria-label="Facebook" className="hover:text-ink transition-colors"><Facebook className="h-4 w-4" /></a>
          <a href="https://t.me" aria-label="Telegram" className="hover:text-ink transition-colors"><Send className="h-4 w-4" /></a>
        </div>
        <p className="tracking-[0.12em] text-muted">Графік роботи: 09:00 – 19:00</p>
        <a href="tel:+380000000000" className="tracking-[0.12em] hover:text-mauve transition-colors">+38 (000) 000-00-00</a>
      </div>
    </div>
  );
}
