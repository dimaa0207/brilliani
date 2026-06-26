import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const slides = [
  {
    img: 'https://picsum.photos/seed/brillani-hero1/1600/900?grayscale',
    eyebrow: 'Нова колекція',
    title: 'Образи, що говорять за тебе',
    sub: 'Преміальний жіночий одяг із контрольованою якістю крою.',
  },
  {
    img: 'https://picsum.photos/seed/brillani-hero2/1600/900?grayscale',
    eyebrow: 'BRILLANI Premium',
    title: 'Класика для сучасного гардероба',
    sub: 'Костюми, сукні й піджаки, що легко поєднуються між собою.',
  },
  {
    img: 'https://picsum.photos/seed/brillani-hero3/1600/900?grayscale',
    eyebrow: 'Power Mood',
    title: 'Силует, продуманий до деталей',
    sub: 'Якісні тканини та посадка, що підкреслює фігуру.',
  },
];

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function Hero() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduceMotion()) return; // respect reduced-motion (audit A5)
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative h-[82vh] min-h-[560px] w-full overflow-hidden bg-sand">
      {slides.map((s, idx) => (
        <div key={idx} className={`absolute inset-0 transition-opacity duration-1000 ${idx === i ? 'opacity-100' : 'opacity-0'}`} aria-hidden={idx !== i}>
          <img src={s.img} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent" />
          <div className="absolute inset-0 flex items-end justify-center pb-24">
            <div className="max-w-2xl px-6 text-center text-ivory">
              <p className="eyebrow mb-4 text-ivory/80">{s.eyebrow}</p>
              <h1 className="font-display text-4xl leading-[1.08] md:text-6xl">{s.title}</h1>
              <p className="mx-auto mt-4 max-w-md text-[15px] text-ivory/85">{s.sub}</p>
              {/* CRO C1: one clear primary CTA, repeated consistently */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to="/shop" className="btn-light">Перейти до каталогу</Link>
                <Link to="/category/sukni" className="text-[12px] uppercase tracking-[0.14em] text-ivory underline-offset-4 hover:underline">
                  Дивитися сукні
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, idx) => (
          <button key={idx} aria-label={`Слайд ${idx + 1}`} onClick={() => setI(idx)} className={`h-[3px] w-8 transition-colors ${idx === i ? 'bg-ivory' : 'bg-ivory/40'}`} />
        ))}
      </div>
    </section>
  );
}
