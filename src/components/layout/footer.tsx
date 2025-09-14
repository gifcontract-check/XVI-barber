import Link from "next/link";
import { BUSINESS_INFO, OPENING_HOURS } from "@/lib/constants";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const instagram = BUSINESS_INFO.socials.find(s => s.name === 'Instagram');

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-primary/20">
      <div className="container py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center" aria-label="Accueil">
               <Image src="/logo.png" alt="XVI Barber Lens Logo" width={120} height={120} />
            </Link>
          </div>

          <div className="space-y-6">
             <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold font-headline text-primary-foreground">Adresse</h3>
                  <p className="text-muted-foreground mt-1">{BUSINESS_INFO.address}</p>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold font-headline text-primary-foreground">Contact</h3>
                   <a href={BUSINESS_INFO.phone_link} className="text-muted-foreground hover:text-primary transition-colors mt-1 block">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
          </div>

          <div className="md:col-span-2">
             <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1 shrink-0" />
                 <div>
                    <h3 className="text-lg font-semibold font-headline text-primary-foreground">Horaires d'ouverture</h3>
                    <ul className="space-y-2 text-muted-foreground mt-2">
                        {OPENING_HOURS.map((item) => (
                        <li key={item.day} className="flex justify-between max-w-xs gap-6">
                            <span>{item.day}</span>
                            <span className="font-mono">{item.hours}</span>
                        </li>
                        ))}
                    </ul>
                 </div>
              </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-primary/10 flex flex-col sm:flex-row justify-between items-center text-muted-foreground text-sm">
           <p>&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Tous droits réservés.</p>
           <div className="flex items-center gap-4 mt-4 sm:mt-0">
                {instagram && (
                    <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                        <Instagram className="h-6 w-6" />
                        <span className="sr-only">Instagram</span>
                    </a>
                )}
            </div>
        </div>
      </div>
    </footer>
  );
}
