import { useState } from 'react';
import Hero from '../sections/Hero';
import { CategoryGrid, BrandStatement } from '../sections/Highlights';
import TrustBar from '../components/TrustBar';
import ProductShowcase from '../sections/ProductShowcase';
import { Testimonials, BlogTeaser, Newsletter } from '../sections/Engagement';
import QuickViewModal from '../components/QuickViewModal';
import useTitle from '../hooks/useTitle';

export default function Home() {
  const [quickView, setQuickView] = useState(null);
  useTitle('');

  return (
    <>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <BrandStatement />
      <ProductShowcase onQuickView={setQuickView} />
      <Testimonials />
      <BlogTeaser />
      <Newsletter />
      <QuickViewModal product={quickView} onClose={() => setQuickView(null)} />
    </>
  );
}
