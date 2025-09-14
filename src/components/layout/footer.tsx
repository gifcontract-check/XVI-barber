import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BUSINESS_INFO, OPENING_HOURS } from "@/lib/constants";
import { Scissors } from "lucide-react";

export function Footer() {
  const condensedHours = "Dim: 14h-20h, Lun-Sam: 10h-20h";

  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scissors className="h-6 w-6 text-primary" />
              <span className="font-bold uppercase tracking-wider">
                {BUSINESS_INFO.name}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} {BUSINESS_INFO.name}. Tous droits réservés.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3 uppercase">Contact & Horaires</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>{BUSINESS_INFO.address}</li>
              <li>{BUSINESS_INFO.phone}</li>
              <li>{condensedHours}</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 uppercase">Suivez-nous</h3>
            <div className="flex justify-center md:justify-start gap-4 mb-4">
              {BUSINESS_INFO.socials.map((social) => (
                <Link
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <social.icon className="h-6 w-6" />
                </Link>
              ))}
            </div>
            <Button asChild variant="secondary" size="sm">
              <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
                Réserver sur Planity
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
