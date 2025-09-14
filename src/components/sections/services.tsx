import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { SERVICES } from "@/lib/constants";
import { Scissors } from "lucide-react";

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Découvrez nos prestations de qualité pour un style impeccable.">
          Nos Prestations
        </Heading>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <Card key={index} className="flex flex-col transform hover:-translate-y-2 transition-transform duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <Scissors className="h-6 w-6 text-primary"/>
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
              <CardFooter>
                <p className="text-lg font-semibold text-primary">{service.price}</p>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
