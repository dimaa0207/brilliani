import { useState } from 'react';
import Hero from '../sections/Hero';
import { CategoryGrid, ValueProps, BrandStatement } from '../sections/Highlights';
import ProductShowcase from '../sections/ProductShowcase';
import { Testimonials, BlogTeaser, Newsletter } from '../sections/Engagement';
import QuickViewModal from '../components/QuickViewModal';

export default function Home() {
  const [quickView, setQuickView] = useState(null);

  return (
    <>
      <Hero />
      <CategoryGrid />
      <ValueProps />
      <BrandStatement />
      <ProductShowcase onQuickView={setQuickView} />
      <Testimonials />
      <BlogTeaser />
      <Newsletter />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
