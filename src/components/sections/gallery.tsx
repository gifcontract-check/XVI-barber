import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith("gallery-")
  );

  return (
    <section id="gallery" className="py-20 sm:py-28">
      <div className="container">
        <Heading description="Découvrez notre savoir-faire à travers nos réalisations.">
          Galerie Avant / Après
        </Heading>
        <div className="mt-12 columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image) => (
            <div key={image.id} className="break-inside-avoid">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    width={500}
                    height={500}
                    className="w-full h-auto object-cover transition-transform duration-300 hover:scale-105"
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
