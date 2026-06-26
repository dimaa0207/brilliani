import { Link } from 'react-router-dom';

const reviews = [
  { name: 'Олена', text: 'Просто закохалась — сидить ідеально.', img: 'https://picsum.photos/seed/brillani-rev1/400/400?grayscale' },
  { name: 'Марія', text: 'Образ, що говорить за тебе.', img: 'https://picsum.photos/seed/brillani-rev2/400/400?grayscale' },
  { name: 'Софія', text: 'Універсальний образ на кожен день.', img: 'https://picsum.photos/seed/brillani-rev3/400/400?grayscale' },
  { name: 'Анна', text: 'Найкраща покупка цього року.', img: 'https://picsum.photos/seed/brillani-rev4/400/400?grayscale' },
];

export function Testimonials() {
  return (
    <section className="border-y border-line bg-sand">
      <div className="mx-auto max-w-site px-6 py-20">
        <div className="reveal mb-12 text-center">
          <p className="eyebrow mb-3">Відгуки</p>
          <h2 className="font-display text-4xl">Ваші слова — наша мотивація</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="reveal flex flex-col items-center gap-4 text-center">
              <img src={r.img} alt={r.name} className="h-20 w-20 rounded-full object-cover" />
              <blockquote className="font-display text-xl leading-snug text-ink">“{r.text}”</blockquote>
              <figcaption className="text-[11px] uppercase tracking-[0.16em] text-muted">{r.name}</figcaption>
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
              <img src={p.img} alt={p.title} loading="lazy" className="aspect-[7/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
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
  return (
    <section className="bg-ink text-ivory">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <p className="eyebrow mb-4 text-ivory/60">Залишайся в курсі</p>
        <h2 className="font-display text-4xl leading-tight">Отримуйте нові колекції першими</h2>
        <div className="mx-auto mt-8 flex max-w-md border border-ivory/30">
          <input
            type="email"
            placeholder="Ваш email"
            className="w-full bg-transparent px-4 py-3 text-sm placeholder-ivory/40 outline-none"
          />
          <button className="bg-ivory px-6 text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-mauve hover:text-ivory transition-colors">
            Підписатися
          </button>
        </div>
        <label className="mt-4 inline-flex items-center gap-2 text-[12px] text-ivory/50">
          <input type="checkbox" className="accent-mauve" /> Я погоджуюсь з умовами обробки даних
        </label>
      </div>
    </section>
  );
}
