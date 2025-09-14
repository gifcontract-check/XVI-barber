import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BUSINESS_INFO } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-barber-shop");

  return (
    <section id="home" className="relative h-[90vh] min-h-[700px] flex items-center justify-center text-center text-white">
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
      <div className="absolute inset-0 bg-black/70" />
      <div className="container z-10 flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold tracking-tight text-shadow-lg animate-fade-in-down">
          XVI Barber Lens
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-white/90 animate-fade-in-up">
          L'art de la coiffure et de la barbe, où le style est une signature.
        </p>
        <Button asChild size="lg" className="mt-8 group animate-fade-in-up bg-white text-black hover:bg-white/90" style={{ animationDelay: '0.5s' }}>
          <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
            Prendre Rendez-vous
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
