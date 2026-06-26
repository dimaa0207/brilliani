import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    img: 'https://picsum.photos/seed/brillani-hero1/1600/900?grayscale',
    eyebrow: 'Нова колекція',
    title: 'Обери стиль, що говорить за тебе',
    cta: 'Переглянути',
    to: '/shop',
  },
  {
    img: 'https://picsum.photos/seed/brillani-hero2/1600/900?grayscale',
    eyebrow: 'BRILLANI Premium',
    title: 'Класика, що легко інтегрується в сучасний гардероб',
    cta: 'Перейти',
    to: '/category/kostyumy',
  },
  {
    img: 'https://picsum.photos/seed/brillani-hero3/1600/900?grayscale',
    eyebrow: 'Power Mood',
    title: 'Силует, продуманий до деталей',
    cta: 'Дивитися',
    to: '/category/pidzhaky',
  },
];

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[78vh] min-h-[520px] w-full overflow-hidden bg-sand">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={s.img} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
          <div className="absolute inset-0 flex items-end justify-center pb-24">
            <div className="max-w-2xl px-6 text-center text-ivory">
              <p className="eyebrow mb-4 text-ivory/80">{s.eyebrow}</p>
              <h1 className="font-display text-4xl leading-[1.1] md:text-6xl">{s.title}</h1>
              <Link to={s.to} className="btn-light mt-8">{s.cta}</Link>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Слайд ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-[3px] w-8 transition-colors ${idx === i ? 'bg-ivory' : 'bg-ivory/40'}`}
          />
        ))}
      </div>
    </section>
  );
}
