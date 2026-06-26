import { Truck, RefreshCw, ShieldCheck, Headphones } from 'lucide-react';

// CRO C2: reassurance near the buying decision. Edit text to your real policy.
const items = [
  { icon: Truck, title: 'Швидка доставка', text: 'Україною за 1–3 дні' },
  { icon: RefreshCw, title: 'Обмін і повернення', text: '14 днів на рішення' },
  { icon: ShieldCheck, title: 'Безпечна оплата', text: 'Захищений платіж Stripe' },
  { icon: Headphones, title: 'Підтримка', text: 'Допоможемо з вибором' },
];

export default function TrustBar() {
  return (
    <section className="border-y border-line bg-ivory">
      <div className="mx-auto grid max-w-site grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center gap-2 text-center">
            <Icon className="h-6 w-6 text-mauve" strokeWidth={1.4} />
            <p className="text-[12px] uppercase tracking-[0.12em] text-ink">{title}</p>
            <p className="text-[12px] text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
