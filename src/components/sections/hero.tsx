import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BUSINESS_INFO } from "@/lib/constants";
import { ArrowRight, Instagram } from "lucide-react";
import { TikTokIcon, SnapchatIcon } from "@/components/ui/social-icons";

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
        <div className="mt-8 flex items-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <a href="https://www.instagram.com/xvicut/" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110">
                <Instagram className="h-8 w-8" />
                <span className="sr-only">Instagram</span>
            </a>
            <a href="https://www.tiktok.com/@xvibarber62" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110">
                <TikTokIcon className="h-8 w-8" />
                <span className="sr-only">TikTok</span>
            </a>
            <a href="https://www.snapchat.com/add/xvibarber" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-all duration-300 transform hover:scale-110">
                <SnapchatIcon className="h-8 w-8" />
                <span className="sr-only">Snapchat</span>
            </a>
        </div>
      </div>
    </section>
  );
}
