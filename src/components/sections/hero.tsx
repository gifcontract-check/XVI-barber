import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BUSINESS_INFO } from "@/lib/constants";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/XVI barber.mov" type="video/mp4" />
          Votre navigateur ne supporte pas la lecture de vidéos.
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      <div className="container relative z-10 flex flex-col items-center">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline font-normal tracking-tight text-primary animate-fade-in-down">
          XVI BARBER LENS
        </h1>
        <p className="mt-4 text-lg md:text-xl text-white/90 tracking-[0.3em] uppercase animate-fade-in-up" style={{animationDelay: '0.2s'}}>
          L'art du style masculin
        </p>
        <Button asChild size="lg" className="mt-10 group animate-fade-in-up rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105" style={{ animationDelay: '0.4s' }}>
          <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
            Prendre Rendez-vous
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
