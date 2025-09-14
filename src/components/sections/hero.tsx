import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BUSINESS_INFO } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-barber-shop");

  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          priority
          className="object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent" />
      <div className="container relative z-10 flex flex-col items-start text-left">
        <p className="text-lg md:text-xl text-primary font-semibold tracking-widest uppercase animate-fade-in-down">
          Barbier Professionnel à Lens
        </p>
        <h1 className="mt-2 text-5xl md:text-7xl lg:text-8xl font-headline font-bold tracking-tight text-white text-shadow-lg animate-fade-in-down" style={{animationDelay: '0.2s'}}>
          L'Élégance <br /> au Masculin
        </h1>
        <p className="mt-6 max-w-xl text-lg md:text-xl text-white/80 animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          Offrez-vous une expérience unique où tradition et modernité se rencontrent pour un style qui vous est propre.
        </p>
        <Button asChild size="lg" className="mt-10 group animate-fade-in-up bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-10 py-7 text-lg" style={{ animationDelay: '0.6s' }}>
          <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
            Prendre Rendez-vous
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
