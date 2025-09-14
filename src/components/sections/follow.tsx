import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { BUSINESS_INFO } from "@/lib/constants";
import { Instagram } from "lucide-react";
import Link from "next/link";

export function Follow() {
    const instagram = BUSINESS_INFO.socials.find(s => s.name === 'Instagram');

    return (
        <section id="follow" className="py-20 sm:py-28 bg-secondary">
            <div className="container text-center">
                <Heading description="Restez connecté et découvrez nos dernières créations en temps réel.">
                    Suivez-nous sur Instagram
                </Heading>
                <div className="mt-8">
                     {instagram && (
                        <Button asChild size="lg" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105">
                            <Link href={instagram.url} target="_blank" rel="noopener noreferrer">
                                <Instagram className="mr-3 h-6 w-6"/>
                                @xvicut
                            </Link>
                        </Button>
                     )}
                </div>
            </div>
        </section>
    );
}
