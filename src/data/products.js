// BRILLANI mock catalogue.
// Replace `image`/`hover` with your own product photos and edit freely.
// Placeholder images use picsum (grayscale) so the layout looks cohesive until you add real shots.

export const categories = [
  { slug: 'kostyumy', name: 'Ділові костюми' },
  { slug: 'sukni', name: 'Сукні' },
  { slug: 'pidzhaky', name: 'Піджаки' },
  { slug: 'zhyleti', name: 'Жилети' },
  { slug: 'spidnytsi', name: 'Спідниці' },
  { slug: 'basky', name: 'Баски' },
  { slug: 'bluzky', name: 'Блузки та туніки' },
  { slug: 'bryuki', name: 'Брюки' },
  { slug: 'palta', name: 'Пальта' },
  { slug: 'golfy', name: 'Гольфи' },
  { slug: 'shorty', name: 'Шорти' },
  { slug: 'futbolky', name: 'Футболки' },
];

export const collections = [
  { slug: 'power-mood', name: 'Power Mood' },
  { slug: 'evening-glow', name: 'Evening Glow' },
];

const img = (seed) => `https://picsum.photos/seed/brillani-${seed}/600/800?grayscale`;

export const products = [
  { id: 1,  slug: 'kostyum-nora', name: 'Костюм NORA шоколадний', category: 'kostyumy', price: 3200, image: img(1), hover: img(11), tags: ['bestseller', 'new'] },
  { id: 2,  slug: 'suknya-chloe-chorna', name: 'Сукня CHLOE чорна з мереживом', category: 'sukni', price: 2400, image: img(2), hover: img(12), tags: ['bestseller'] },
  { id: 3,  slug: 'pidzhak-judi-zelenyy', name: 'Піджак oversize JUDI зелений', category: 'pidzhaky', price: 2500, image: img(3), hover: img(13), tags: ['new'] },
  { id: 4,  slug: 'zhylet-nora-bezhevyy', name: 'Жилет NORA бежевий з поясом', category: 'zhyleti', price: 1700, image: img(4), hover: img(14), tags: ['favourite'] },
  { id: 5,  slug: 'spidnytsia-milan', name: 'Спідниця-шорти MILAN сіра', category: 'spidnytsi', price: 1300, image: img(5), hover: img(15), tags: ['new'] },
  { id: 6,  slug: 'baska-alba-moloko', name: 'Баска ALBA молочна', category: 'basky', price: 1300, image: img(6), hover: img(16), tags: ['bestseller', 'favourite'] },
  { id: 7,  slug: 'bluzka-saint', name: 'Блуза SAINT мʼятна', category: 'bluzky', price: 1100, image: img(7), hover: img(17), tags: ['favourite'] },
  { id: 8,  slug: 'palto-paola-grafit', name: 'Пальто oversize PAOLA графіт', category: 'palta', price: 6700, salePrice: 4999, image: img(8), hover: img(18), tags: ['bestseller'] },
  { id: 9,  slug: 'palto-paola-chorne', name: 'Пальто oversize PAOLA чорне', category: 'palta', price: 6400, salePrice: 4999, image: img(9), hover: img(19), tags: ['favourite'] },
  { id: 10, slug: 'golf-sofi-bezhevyy', name: 'Гольф SOFI бежевий у рубчик', category: 'golfy', price: 820, salePrice: 450, image: img(10), hover: img(20), tags: ['bestseller'] },
  { id: 11, slug: 'bryuki-adele', name: 'Брюки ADELE сірі у смужку', category: 'bryuki', price: 1800, image: img(21), hover: img(31), tags: ['new'] },
  { id: 12, slug: 'suknya-evening-glow', name: 'Сукня EVENING вечірня', category: 'sukni', price: 2900, image: img(22), hover: img(32), tags: ['new', 'favourite'] },
  { id: 13, slug: 'kostyum-power', name: 'Костюм POWER графітовий', category: 'kostyumy', price: 3400, image: img(23), hover: img(33), tags: ['bestseller'] },
  { id: 14, slug: 'pidzhak-judi-rozhevyy', name: 'Піджак oversize JUDI рожевий', category: 'pidzhaky', price: 2500, image: img(24), hover: img(34), tags: ['new'] },
  { id: 15, slug: 'baska-alba-chorna', name: 'Баска ALBA чорна', category: 'basky', price: 1300, image: img(25), hover: img(35), tags: ['favourite'] },
  { id: 16, slug: 'shorty-adele', name: 'Шорти ADELE світло-сірі', category: 'shorty', price: 1300, image: img(26), hover: img(36), tags: ['new'] },
  { id: 17, slug: 'futbolka-base', name: 'Футболка BASE біла', category: 'futbolky', price: 650, image: img(27), hover: img(37), tags: ['favourite'] },
  { id: 18, slug: 'spidnytsia-long', name: 'Спідниця максі MILAN', category: 'spidnytsi', price: 1600, image: img(28), hover: img(38), tags: ['new'] },
  { id: 19, slug: 'zhylet-power', name: 'Жилет POWER сірий', category: 'zhyleti', price: 1900, image: img(29), hover: img(39), tags: ['bestseller'] },
  { id: 20, slug: 'palto-classic', name: 'Пальто CLASSIC бежеве', category: 'palta', price: 5800, image: img(30), hover: img(40), tags: ['favourite', 'new'] },
  { id: 21, slug: 'suknya-day', name: 'Сукня DAY повсякденна', category: 'sukni', price: 1900, image: img(41), hover: img(51), tags: ['bestseller'] },
  { id: 22, slug: 'bluzka-silk', name: 'Блуза SILK кремова', category: 'bluzky', price: 1400, image: img(42), hover: img(52), tags: ['new'] },
  { id: 23, slug: 'bryuki-wide', name: 'Брюки WIDE чорні', category: 'bryuki', price: 1700, image: img(43), hover: img(53), tags: ['favourite'] },
  { id: 24, slug: 'golf-base-chornyy', name: 'Гольф BASE чорний', category: 'golfy', price: 870, salePrice: 450, image: img(44), hover: img(54), tags: ['bestseller'] },
  { id: 25, slug: 'kostyum-evening', name: 'Костюм EVENING атласний', category: 'kostyumy', price: 3900, image: img(45), hover: img(55), tags: ['new', 'favourite'] },
];

export const byTag = (tag) => products.filter((p) => p.tags.includes(tag));
export const bySlug = (slug) => products.find((p) => p.slug === slug);
export const byCategory = (cat) => products.filter((p) => p.category === cat);
export const catName = (slug) => (categories.find((c) => c.slug === slug) || {}).name || slug;
