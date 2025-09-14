"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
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
  
  const NavLinks = ({ className }: { className?: string }) => (
     <nav className={cn("flex items-center gap-6 text-sm font-medium uppercase tracking-wider", className)}>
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
            <Link href="/" className="flex items-center" aria-label="Accueil">
               <div className="border border-primary/50 px-4 py-2">
                 <span className="text-lg font-bold uppercase tracking-widest font-headline text-foreground">
                    {BUSINESS_INFO.name}
                 </span>
               </div>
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
                    <div className="p-4 border-b">
                       <Link href="/" className="flex items-center" aria-label="Accueil">
                           <div className="border border-primary/50 px-4 py-2">
                             <span className="text-lg font-bold uppercase tracking-widest font-headline text-foreground">
                                {BUSINESS_INFO.name}
                             </span>
                           </div>
                        </Link>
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
           <Link href="/" className="flex items-center" aria-label="Accueil">
             <div className="border border-primary/50 px-4 py-2">
               <span className="text-lg font-bold uppercase tracking-widest font-headline text-foreground">
                  {BUSINESS_INFO.name}
               </span>
             </div>
          </Link>
          <div className="flex items-center gap-6">
            <NavLinks />
            <Button asChild size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-none px-6">
              <Link href={BUSINESS_INFO.booking_url} target="_blank" rel="noopener noreferrer">
                Réserver
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}