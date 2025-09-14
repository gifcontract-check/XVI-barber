import Image from 'next/image';
import { Heading } from '@/components/ui/heading';
import { COLLABORATORS } from '@/lib/constants';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export function Collaborators() {
  const collaboratorImages = Object.fromEntries(
    PlaceHolderImages.filter((img) => img.id.startsWith('collaborator-')).map(
      (img) => [img.id, img]
    )
  );

  return (
    <section id="collaborators" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading
          description="Notre équipe de barbiers passionnés et talentueux est prête à vous offrir une expérience inoubliable."
        >
          Nos Collaborateurs
        </Heading>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COLLABORATORS.map((collaborator) => {
            const image = collaboratorImages[collaborator.image];
            return (
              <Card
                key={collaborator.name}
                className="group flex flex-col items-center text-center bg-card border-transparent overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
              >
                {image && (
                  <div className="w-full h-80 relative overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <CardContent className="p-6 flex-grow flex flex-col justify-start">
                  <h3 className="text-2xl font-bold font-headline text-primary">
                    {collaborator.name}
                  </h3>
                  <p className="text-muted-foreground mt-3 text-sm">
                    {collaborator.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
