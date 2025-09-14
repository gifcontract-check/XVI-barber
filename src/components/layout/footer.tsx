import Link from "next/link";
import { BUSINESS_INFO, OPENING_HOURS } from "@/lib/constants";
import { Clock, Instagram, MapPin, Phone } from "lucide-react";
import { TikTokIcon, SnapchatIcon } from "@/components/ui/social-icons";

export function Footer() {

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-primary/20">
      <div className="container py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-6">
             <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold font-headline text-primary">Adresse</h3>
                  <p className="text-primary/80 mt-1">{BUSINESS_INFO.address}</p>
                </div>
              </div>
               <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1 shrink-0" />
                <div>
                  <h3 className="text-lg font-semibold font-headline text-primary">Contact</h3>
                   <a href={BUSINESS_INFO.phone_link} className="text-primary/80 hover:text-primary transition-colors mt-1 block">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
          </div>

          <div>
             <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1 shrink-0" />
                 <div>
                    <h3 className="text-lg font-semibold font-headline text-primary">Horaires d'ouverture</h3>
                    <ul className="space-y-2 text-primary/80 mt-2">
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
          
          <div>
            <h3 className="text-lg font-semibold font-headline text-primary">Nous suivre</h3>
            <div className="flex items-center gap-6 mt-4">
                <a href="https://www.instagram.com/xvicut/" target="_blank" rel="noopener noreferrer" className="text-primary/80 hover:text-primary transition-all duration-300 transform hover:scale-110">
                    <Instagram className="h-10 w-10" />
                    <span className="sr-only">Instagram</span>
                </a>
                <a href="https://www.tiktok.com/@xvibarber62" target="_blank" rel="noopener noreferrer" className="text-primary/80 hover:text-primary transition-all duration-300 transform hover:scale-110">
                    <TikTokIcon className="h-10 w-10" />
                    <span className="sr-only">TikTok</span>
                </a>
                <a href="https://www.snapchat.com/add/xvibarber" target="_blank" rel="noopener noreferrer" className="text-primary/80 hover:text-primary transition-all duration-300 transform hover:scale-110">
                    <SnapchatIcon className="h-10 w-10" />
                    <span className="sr-only">Snapchat</span>
                </a>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-primary/10 flex justify-center items-center text-primary/80 text-sm">
           <p className="text-center">&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
