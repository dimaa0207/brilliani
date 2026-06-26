import { Link } from 'react-router-dom';
import { ShieldCheck, Scissors, Sparkles, Droplets } from 'lucide-react';
import { categories } from '../data/products';

const tileImg = (slug) => `https://picsum.photos/seed/brillani-cat-${slug}/600/750?grayscale`;

export function CategoryGrid() {
  const featured = categories.slice(0, 8);
  return (
    <section className="mx-auto max-w-site px-6 py-20">
      <div className="reveal mb-10 text-center">
        <p className="eyebrow mb-3">Каталог</p>
        <h2 className="font-display text-4xl">Обери свою категорію</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {featured.map((c) => (
          <Link key={c.slug} to={`/category/${c.slug}`} className="group relative block overflow-hidden bg-sand">
            <div className="aspect-[4/5]">
              <img src={tileImg(c.slug)} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/55 to-transparent p-4">
              <span className="font-body text-[12px] uppercase tracking-[0.16em] text-ivory">{c.name}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const props = [
  { icon: ShieldCheck, title: 'Гарантована якість' },
  { icon: Scissors, title: 'Досконале виробництво' },
  { icon: Sparkles, title: 'Трендовий дизайн' },
  { icon: Droplets, title: 'Простий догляд' },
];

export function ValueProps() {
  return (
    <section className="border-y border-line bg-sand">
      <div className="mx-auto grid max-w-site grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
        {props.map(({ icon: Icon, title }) => (
          <div key={title} className="reveal flex flex-col items-center gap-3 text-center">
            <Icon className="h-7 w-7 text-mauve" strokeWidth={1.3} />
            <p className="text-[12px] uppercase tracking-[0.14em] text-ink">{title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function BrandStatement() {
  return (
    <section className="mx-auto grid max-w-site grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-2">
      <div className="reveal order-2 md:order-1">
        <p className="eyebrow mb-4">Про бренд</p>
        <h2 className="font-display text-4xl leading-tight md:text-5xl">Твій стиль. Твоя історія.</h2>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
          BRILLANI — поєднання стильного дизайну, контрольованої якості та справжнього комфорту.
          Ми створюємо одяг для жінки, яка точно знає, чого прагне.
        </p>
        <Link to="/shop" className="btn-outline mt-8">Переглянути колекцію</Link>
      </div>
      <div className="reveal order-1 overflow-hidden bg-sand md:order-2">
        <img
          src="https://picsum.photos/seed/brillani-brand/900/1100?grayscale"
          alt="BRILLANI"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
    </section>
  );
}
