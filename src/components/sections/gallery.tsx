import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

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
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={cn(
                "group overflow-hidden rounded-lg block border-2 border-transparent hover:border-primary transition-all duration-300",
                {
                  "md:col-span-2 lg:col-span-2": index === 1 || index === 2,
                }
              )}
            >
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
      </div>
    </section>
  );
}
