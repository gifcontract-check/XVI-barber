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
            <div key={index} className="flex flex-col p-8 border rounded-lg bg-card hover:border-primary transition-colors duration-300">
              <div className="flex-grow">
                <h3 className="text-2xl font-bold font-headline text-primary">{service.title}</h3>
                <p className="text-muted-foreground mt-2">{service.description}</p>
              </div>
              <p className="text-3xl font-bold text-foreground mt-6">{service.price}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
            <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
              Voir tous les services et réserver
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
