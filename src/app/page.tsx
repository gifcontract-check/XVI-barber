import { Hero } from '@/components/sections/hero';
import { Services } from '@/components/sections/services';
import { Gallery } from '@/components/sections/gallery';
import { Testimonials } from '@/components/sections/testimonials';
import { ContactAndHours } from '@/components/sections/contact-and-hours';
import { StyleRecommendation } from '@/components/sections/style-recommendation';
import { ContactForm } from '@/components/contact-form';

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Services />
      <StyleRecommendation />
      <Gallery />
      <Testimonials />
      <ContactAndHours />
      <section id="contact-form" className="py-20 sm:py-28 bg-background">
        <div className="container max-w-2xl">
           <h2 className="text-3xl font-headline text-center mb-2 text-primary">Une Question ?</h2>
           <h3 className="text-4xl sm:text-5xl font-bold text-center font-headline mb-10">Contactez-nous</h3>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
