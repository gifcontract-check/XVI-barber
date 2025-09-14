import { Heading } from "@/components/ui/heading";
import { SERVICES } from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Découvrez nos prestations de qualité pour un style impeccable.">
          Nos Prestations
        </Heading>
        <div className="mt-12 max-w-4xl mx-auto space-y-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 border rounded-lg bg-background hover:shadow-md transition-shadow">
              <div>
                <h3 className="text-xl font-bold font-headline">{service.title}</h3>
                <p className="text-muted-foreground mt-1 max-w-md">{service.description}</p>
              </div>
              <p className="text-lg font-bold text-primary mt-4 md:mt-0 md:ml-6 shrink-0">{service.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
