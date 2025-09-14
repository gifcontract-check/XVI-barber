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

          <div className="md:col-span-2">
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
        </div>
        <div className="mt-16 pt-8 border-t border-primary/10 flex flex-col-reverse sm:flex-row justify-between items-center text-primary/80 text-sm gap-6">
           <p className="text-center sm:text-left">&copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Tous droits réservés.</p>
           <div className="flex flex-col items-center sm:items-end gap-2">
                <p className="font-semibold text-primary">Nous suivre :</p>
                <div className="flex items-center gap-4">
                    <a href="https://www.instagram.com/xvicut/" target="_blank" rel="noopener noreferrer" className="text-primary/80 hover:text-primary transition-colors">
                        <Instagram className="h-6 w-6" />
                        <span className="sr-only">Instagram</span>
                    </a>
                    <a href="https://www.tiktok.com/@xvibarber62" target="_blank" rel="noopener noreferrer" className="text-primary/80 hover:text-primary transition-colors">
                        <TikTokIcon className="h-6 w-6" />
                        <span className="sr-only">TikTok</span>
                    </a>
                    <a href="https://www.snapchat.com/add/xvibarber" target="_blank" rel="noopener noreferrer" className="text-primary/80 hover:text-primary transition-colors">
                        <SnapchatIcon className="h-6 w-6" />
                        <span className="sr-only">Snapchat</span>
                    </a>
                </div>
            </div>
        </div>
      </div>
    </footer>
  );
}
