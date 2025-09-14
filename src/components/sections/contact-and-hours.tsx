import { Heading } from "@/components/ui/heading";
import { BUSINESS_INFO, MAP_EMBED_URL, OPENING_HOURS } from "@/lib/constants";
import { Clock, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";

export function ContactAndHours() {
  return (
    <section id="contact" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Une question ? N'hésitez pas à nous contacter.">
          Contact & Horaires
        </Heading>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-primary font-headline">Rendez-nous visite</h3>
                <div className="space-y-4 text-muted-foreground">
                  <div className="flex items-start gap-4">
                    <MapPin className="h-5 w-5 text-primary mt-1 shrink-0" />
                    <span>{BUSINESS_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Phone className="h-5 w-5 text-primary shrink-0" />
                    <a href={BUSINESS_INFO.phone_link} className="hover:text-primary transition-colors">{BUSINESS_INFO.phone}</a>
                  </div>
                </div>
              </div>
               <div>
              <h3 className="text-2xl font-semibold mb-4 text-primary font-headline">Horaires</h3>
              <ul className="space-y-2 text-muted-foreground">
                {OPENING_HOURS.map((item) => (
                  <li key={item.day} className="flex justify-between">
                    <span>{item.day}</span>
                    <span className="font-mono">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border-2 border-primary">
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
             <div className="mt-12 text-center">
              <p className="mb-4 text-lg">Prêt pour votre nouvelle coupe ?</p>
               <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
                 <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">Réserver votre créneau</Link>
               </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
