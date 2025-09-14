"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS, BUSINESS_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };
  
  const midIndex = Math.ceil(NAV_LINKS.length / 2);
  const firstHalfNavLinks = NAV_LINKS.slice(0, midIndex);
  const secondHalfNavLinks = NAV_LINKS.slice(midIndex);

  const NavLinks = ({ className }: { className?: string }) => (
     <nav className={cn("flex items-center gap-8 text-sm font-medium uppercase tracking-wider", className)}>
      {NAV_LINKS.map((link) => (
        <button
          key={link.href}
          onClick={() => scrollToSection(link.href)}
          className="relative group transition-colors pb-1.5 text-foreground/80 hover:text-foreground"
        >
          <span>{link.label}</span>
          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 ease-out group-hover:w-full"></span>
        </button>
      ))}
    </nav>
  );
  
    const DesktopNav = () => (
    <>
      <nav className={cn("flex items-center justify-end gap-8 text-sm font-medium uppercase tracking-wider w-1/3")}>
        {firstHalfNavLinks.map((link) => (
           <button
            key={link.href}
            onClick={() => scrollToSection(link.href)}
            className="relative group transition-colors pb-1.5 text-foreground/80 hover:text-foreground"
          >
            <span>{link.label}</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 ease-out group-hover:w-full"></span>
          </button>
        ))}
      </nav>
       <div className="w-1/3 flex justify-center">
        <Link href="/" className="flex items-center gap-2" aria-label="Accueil">
          <Scissors className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold uppercase tracking-wider font-headline">
            {BUSINESS_INFO.name}
          </span>
        </Link>
      </div>
      <nav className={cn("flex items-center justify-start gap-8 text-sm font-medium uppercase tracking-wider w-1/3")}>
        {secondHalfNavLinks.map((link) => (
           <button
            key={link.href}
            onClick={() => scrollToSection(link.href)}
            className="relative group transition-colors pb-1.5 text-foreground/80 hover:text-foreground"
          >
            <span>{link.label}</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 ease-out group-hover:w-full"></span>
          </button>
        ))}
        <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105">
            <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
              Réserver
            </Link>
          </Button>
      </nav>
    </>
  );


  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
          : "bg-transparent"
      )}
    >
      <div className="container flex h-20 items-center justify-between">
         {/* Mobile Header */}
        <div className="flex md:hidden items-center justify-between w-full">
            <Link href="/" className="flex items-center gap-2" aria-label="Accueil">
                <Scissors className="h-8 w-8 text-primary" />
                 <span className="text-xl font-bold uppercase tracking-wider font-headline">
                    {BUSINESS_INFO.name}
                </span>
            </Link>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Ouvrir le menu</span>
                </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
                <div className="flex flex-col h-full">
                    <div className="flex items-center gap-2 p-4 border-b">
                    <Scissors className="h-6 w-6 text-primary" />
                    <span className="font-bold uppercase tracking-wider">{BUSINESS_INFO.name}</span>
                    </div>
                    <NavLinks className="flex-col items-start gap-6 p-4 text-lg"/>
                    <div className="mt-auto p-4 border-t">
                    <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
                        Réserver
                        </Link>
                    </Button>
                    </div>
                </div>
                </SheetContent>
            </Sheet>
        </div>

        {/* Desktop Header */}
        <div className="hidden md:flex items-center justify-between w-full">
           <DesktopNav />
        </div>
      </div>
    </header>
  );
}
