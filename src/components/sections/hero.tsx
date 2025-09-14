import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BUSINESS_INFO } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-barber-shop");

  return (
    <section id="home" className="relative h-[90vh] min-h-[600px] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          priority
          className="object-cover -z-10"
        />
      )}
      <div className="absolute inset-0 bg-black/60 -z-10" />
      <div className="container z-10 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline uppercase font-bold tracking-tighter text-shadow-lg animate-fade-in-down">
          XVI BARBER LENS
        </h1>
        <p className="mt-4 text-lg md:text-xl lg:text-2xl text-primary font-semibold tracking-wide animate-fade-in-up">
          Barber haut de gamme à Lens
        </p>
        <Button asChild size="lg" className="mt-8 group animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
            Réserver maintenant
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
