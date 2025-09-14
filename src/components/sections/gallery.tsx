import Image from "next/image";
import { Heading } from "@/components/ui/heading";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter((img) =>
    img.id.startsWith("gallery-")
  );

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-background">
      <div className="container">
        <Heading description="Découvrez notre savoir-faire à travers nos réalisations.">
          Notre Galerie
        </Heading>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image) => (
            <div key={image.id} className="group overflow-hidden rounded-lg">
              <Image
                src={image.imageUrl}
                alt={image.description}
                data-ai-hint={image.imageHint}
                width={500}
                height={500}
                className="w-full h-auto object-cover aspect-square transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
