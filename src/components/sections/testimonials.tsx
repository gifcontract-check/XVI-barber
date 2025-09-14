import {
  Card,
  CardContent,
  CardHeader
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
import { Quote } from "lucide-react";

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
          className="w-full max-w-4xl mx-auto mt-12"
        >
          <CarouselContent>
            {TESTIMONIALS.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="h-full flex flex-col">
                    <CardHeader>
                      <Quote className="h-8 w-8 text-primary" />
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-between">
                      <blockquote className="text-muted-foreground">
                        "{testimonial.quote}"
                      </blockquote>
                      <p className="mt-4 font-semibold text-right">- {testimonial.author}</p>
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
