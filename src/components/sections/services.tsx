import { Heading } from "@/components/ui/heading";
import { SERVICES } from "@/lib/constants";
import { Button } from "../ui/button";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-background">
      <div className="container">
        <Heading description="Découvrez nos prestations de qualité pour un style impeccable.">
          Nos Prestations
        </Heading>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="group relative flex flex-col p-8 border rounded-lg bg-card overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/20 to-primary/0 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <div className="flex-grow">
                <h3 className="text-2xl font-bold font-headline text-primary">{service.title}</h3>
                <p className="text-muted-foreground mt-2">{service.description}</p>
              </div>
              <p className="text-3xl font-bold text-foreground mt-6">{service.price}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
            <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
              Voir tous les services et réserver
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
