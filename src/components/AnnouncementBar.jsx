// Slim promo bar at the very top. Edit FREE_SHIP / PROMO to your real offer.
// CRO: surfaces a free-shipping threshold and first-order incentive (C4, C5).
const MESSAGES = [
  'Безкоштовна доставка від 2000 ₴',
  '−10% на перше замовлення з кодом BRILLANI10',
];

export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-ivory">
      <div className="mx-auto flex max-w-site items-center justify-center gap-6 px-6 py-2 text-center text-[11px] uppercase tracking-[0.14em]">
        {MESSAGES.map((m, i) => (
          <span key={i} className={i === 1 ? 'hidden sm:inline' : ''}>{m}</span>
        ))}
      </div>
    </div>
  );
}
