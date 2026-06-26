import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

// CRO C3: credible social proof — names + ratings. REPLACE with real reviews
// once you have them; never invent quotes from real customers.
const reviews = [
  { name: 'Олена К.', city: 'Київ', rating: 5, text: 'Костюм сидить ідеально, тканина приємна. Замовлю ще.', img: 'https://picsum.photos/seed/brillani-rev1/200/200?grayscale' },
  { name: 'Марія Т.', city: 'Львів', rating: 5, text: 'Швидка доставка й якісний пошив. Рекомендую.', img: 'https://picsum.photos/seed/brillani-rev2/200/200?grayscale' },
  { name: 'Софія В.', city: 'Одеса', rating: 5, text: 'Універсальні речі — ношу і в офіс, і на зустрічі.', img: 'https://picsum.photos/seed/brillani-rev3/200/200?grayscale' },
  { name: 'Анна Д.', city: 'Дніпро', rating: 5, text: 'Приємно здивована якістю за ці гроші.', img: 'https://picsum.photos/seed/brillani-rev4/200/200?grayscale' },
];

function Stars({ n }) {
  return (
    <div className="flex justify-center gap-0.5" aria-label={`${n} з 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 text-mauve" fill={i < n ? 'currentColor' : 'none'} strokeWidth={1.5} />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="border-y border-line bg-sand">
      <div className="mx-auto max-w-site px-6 py-20">
        <div className="reveal mb-12 text-center">
          <p className="eyebrow mb-3">Відгуки</p>
          <h2 className="font-display text-4xl">Нас обирають по всій Україні</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="reveal flex flex-col items-center gap-3 bg-ivory p-6 text-center">
              <img src={r.img} alt={r.name} className="h-16 w-16 rounded-full object-cover" />
              <Stars n={r.rating} />
              <blockquote className="text-[15px] leading-snug text-ink">“{r.text}”</blockquote>
              <figcaption className="text-[11px] uppercase tracking-[0.14em] text-muted">{r.name} · {r.city}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const posts = [
  { title: 'Капсульний офісний гардероб: піджак, жилет і штани', img: 'https://picsum.photos/seed/brillani-blog1/700/500?grayscale' },
  { title: 'Як поєднувати базові речі у повсякденному стилі', img: 'https://picsum.photos/seed/brillani-blog2/700/500?grayscale' },
  { title: 'Кольори сезону: як обрати актуальний відтінок', img: 'https://picsum.photos/seed/brillani-blog3/700/500?grayscale' },
];

export function BlogTeaser() {
  return (
    <section className="mx-auto max-w-site px-6 py-20">
      <div className="reveal mb-12 text-center">
        <p className="eyebrow mb-3">Журнал</p>
        <h2 className="font-display text-4xl">Look &amp; Mood</h2>
      </div>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {posts.map((p) => (
          <article key={p.title} className="reveal group">
            <Link to="/about" className="block overflow-hidden bg-sand">
              <img src={p.img} alt={p.title} loading="lazy" decoding="async" className="aspect-[7/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </Link>
            <h3 className="mt-4 font-display text-xl leading-snug">
              <Link to="/about" className="hover:text-mauve transition-colors">{p.title}</Link>
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  // No email provider connected yet — this confirms to the user and stops the
  // form looking broken (audit F5). Connect to Mailchimp/Brevo later.
  const submit = () => {
    if (!email.includes('@')) return;
    setDone(true);
  };

  return (
    <section className="bg-ink text-ivory">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <p className="eyebrow mb-4 text-ivory/60">Залишайся в курсі</p>
        <h2 className="font-display text-4xl leading-tight">−10% на перше замовлення</h2>
        <p className="mt-3 text-ivory/70">Підпишіться й отримайте промокод та ранній доступ до нових колекцій.</p>

        {done ? (
          <p className="mt-8 text-mauve">Дякуємо! Ваш промокод: <span className="font-display text-xl">BRILLANI10</span></p>
        ) : (
          <>
            <div className="mx-auto mt-8 flex max-w-md border border-ivory/30">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submit()}
                placeholder="Ваш email"
                aria-label="Ваш email"
                className="w-full bg-transparent px-4 py-3 text-sm placeholder-ivory/40 outline-none"
              />
              <button onClick={submit} className="bg-ivory px-6 text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-mauve hover:text-ivory transition-colors">
                Отримати
              </button>
            </div>
            <p className="mt-4 text-[12px] text-ivory/50">Без спаму. Відписатися можна будь-коли.</p>
          </>
        )}
      </div>
    </section>
  );
}
