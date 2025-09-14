import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "../ui/button";
import Link from "next/link";
import { BUSINESS_INFO } from "@/lib/constants";
import { Instagram } from "lucide-react";

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith("gallery-")
  );

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Découvrez notre savoir-faire à travers nos réalisations.">
          Notre Galerie
        </Heading>
        <div className="mt-12 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image) => (
            <div key={image.id} className="group overflow-hidden rounded-lg block border-2 border-transparent hover:border-primary transition-all duration-300">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                width={500}
                height={500}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full">
                <Link href={BUSINESS_INFO.socials.find(s => s.name === 'Instagram')?.url || '#'} target="_blank" rel="noopener noreferrer">
                    <Instagram className="mr-2 h-5 w-5"/>
                    Suivez-nous sur Instagram
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
