import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BUSINESS_INFO } from "@/lib/constants";
import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scissors className="h-8 w-8" />
              <span className="text-xl font-bold uppercase tracking-wider font-headline">
                {BUSINESS_INFO.name}
              </span>
            </Link>
            <p className="text-sm text-primary-foreground/70">
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Tous droits réservés.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 uppercase font-headline">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#services" className="text-primary-foreground/70 hover:text-primary-foreground">Prestations</Link></li>
              <li><Link href="#gallery" className="text-primary-foreground/70 hover:text-primary-foreground">Galerie</Link></li>
              <li><Link href="#contact" className="text-primary-foreground/70 hover:text-primary-foreground">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 uppercase font-headline">Suivez-nous</h3>
            <div className="flex justify-center md:justify-start gap-4 mb-4">
              {BUSINESS_INFO.socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
