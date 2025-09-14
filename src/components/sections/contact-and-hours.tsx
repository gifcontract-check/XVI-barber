import { Heading } from "@/components/ui/heading";
import { BUSINESS_INFO, MAP_EMBED_URL, OPENING_HOURS } from "@/lib/constants";
import { Clock, MapPin, Phone, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Button } from "../ui/button";
import Link from "next/link";
import { Card, CardContent } from "../ui/card";

export function ContactAndHours() {
  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container">
        <Heading description="Contactez-nous, trouvez-nous, ou prenez rendez-vous. Nous sommes là pour vous.">
          Contact & Accès
        </Heading>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">Informations</h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-center gap-4">
                  <MapPin className="h-5 w-5 text-primary" />
                  <span>{BUSINESS_INFO.address}</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="h-5 w-5 text-primary" />
                  <a href={BUSINESS_INFO.phone_link} className="hover:text-primary transition-colors">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                 <Button asChild variant="outline">
                    <a href={BUSINESS_INFO.phone_link}><Phone className="mr-2"/> Appeler</a>
                 </Button>
                 <Button asChild variant="outline">
                    <a href={BUSINESS_INFO.whatsapp_link} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2"/> WhatsApp</a>
                 </Button>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold mb-4 text-primary">Horaires d'ouverture</h3>
              <Card>
                <CardContent className="p-4">
                  <ul className="space-y-2">
                    {OPENING_HOURS.map((item) => (
                      <li key={item.day} className="flex justify-between text-muted-foreground">
                        <span>{item.day}</span>
                        <span className="font-mono">{item.hours}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden border">
               <iframe
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Carte Google Maps"
              ></iframe>
            </div>

          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-primary">Envoyer un message</h3>
            <Card>
              <CardContent className="p-6">
                <ContactForm />
              </CardContent>
            </Card>
            <div className="text-center">
              <p className="mb-4 text-lg">Prêt pour votre nouvelle coupe ?</p>
               <Button asChild size="lg">
                 <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">Réserver sur Planity</Link>
               </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
