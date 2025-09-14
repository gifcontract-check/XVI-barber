import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Gallery } from '@/components/sections/gallery';
import { Testimonials } from '@/components/sections/testimonials';
import { Collaborators } from '@/components/sections/collaborators';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <Collaborators />
      <Gallery />
      <Testimonials />
    </main>
  );
}
