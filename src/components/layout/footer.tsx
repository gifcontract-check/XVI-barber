import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { Scissors } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Scissors className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold uppercase tracking-wider font-headline">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Tous droits réservés.
            </p>
             <div className="flex justify-center md:justify-start gap-4">
              {BUSINESS_INFO.socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
        </div>
      </div>
    </footer>
  );
}
