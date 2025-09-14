import {
  Card,
  CardContent
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Heading } from "@/components/ui/heading";
import { TESTIMONIALS } from "@/lib/constants";
import { Star } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-secondary">
      <div className="container">
        <Heading description="Nos clients parlent de nous. Leur satisfaction est notre plus grande fierté.">
          Avis Clients
        </Heading>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto mt-12"
        >
          <CarouselContent>
            {TESTIMONIALS.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-4">
                  <Card className="h-full flex flex-col justify-center items-center text-center p-8 bg-background">
                    <div className="flex gap-1 text-yellow-500 mb-4">
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <CardContent className="flex-grow flex flex-col justify-center p-0">
                      <blockquote className="text-muted-foreground italic">
                        "{testimonial.quote}"
                      </blockquote>
                      <p className="mt-6 font-bold font-headline text-lg">- {testimonial.author}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
