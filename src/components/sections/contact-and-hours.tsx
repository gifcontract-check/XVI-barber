import { Heading } from "@/components/ui/heading";
import { BUSINESS_INFO, MAP_EMBED_URL, OPENING_HOURS } from "@/lib/constants";
import { Clock, MapPin, Phone } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";

export function ContactAndHours() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Nous sommes ouverts 7 jours sur 7. N'hésitez pas à passer nous voir.">
          Horaires & Localisation
        </Heading>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-10">
              <div className="flex items-start gap-6">
                <MapPin className="h-8 w-8 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-2xl font-semibold font-headline text-primary-foreground">Adresse</h3>
                  <p className="text-lg text-muted-foreground mt-1">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <Clock className="h-8 w-8 text-primary mt-1 shrink-0" />
                 <div>
                    <h3 className="text-2xl font-semibold font-headline text-primary-foreground">Horaires d'ouverture</h3>
                    <ul className="space-y-2 text-lg text-muted-foreground mt-2">
                        {OPENING_HOURS.map((item) => (
                        <li key={item.day} className="flex justify-between max-w-xs gap-4">
                            <span>{item.day}</span>
                            <span className="font-mono">{item.hours}</span>
                        </li>
                        ))}
                    </ul>
                 </div>
              </div>
               <div className="flex items-start gap-6">
                <Phone className="h-8 w-8 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-2xl font-semibold font-headline text-primary-foreground">Téléphone</h3>
                   <a href={BUSINESS_INFO.phone_link} className="text-lg text-muted-foreground hover:text-primary transition-colors mt-1 block">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden border-2 border-primary">
               <iframe
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte Google Maps"
                className="grayscale invert brightness-75"
              ></iframe>
            </div>
          </div>
        </div>
         <div className="mt-20 text-center">
          <p className="mb-4 text-xl">Prêt pour votre nouvelle coupe ?</p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
              <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">Réserver votre créneau</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
