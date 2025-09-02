import Hero from '@/components/sections/Hero';
import USPs from '@/components/sections/USPs';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import EditorialStrip from '@/components/sections/EditorialStrip';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import NewsletterSection from '@/components/sections/NewsletterSection';

export default function Home() {
  return (
    <>
      <Hero />
      <USPs />
      <FeaturedProducts />
      <EditorialStrip />
      <TestimonialsCarousel />
      <NewsletterSection />
    </>
  );
}
