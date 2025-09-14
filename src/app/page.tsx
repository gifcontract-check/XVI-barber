import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Gallery } from '@/components/sections/gallery';
import { Testimonials } from '@/components/sections/testimonials';
import { ContactAndHours } from '@/components/sections/contact-and-hours';
import { StyleRecommendation } from '@/components/sections/style-recommendation';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <StyleRecommendation />
      <Gallery />
      <Testimonials />
      <ContactAndHours />
    </main>
  );
}
