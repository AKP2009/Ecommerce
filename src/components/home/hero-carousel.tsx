"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface HeroSlide {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
}

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [autoplay] = React.useState(() => Autoplay({ delay: 5500, stopOnInteraction: false }));

  React.useEffect(() => {
    if (!api) return;
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ loop: true }}
      plugins={[autoplay]}
      className="group/hero relative"
    >
      <CarouselContent className="ml-0">
        {slides.map((slide, i) => (
          <CarouselItem key={i} className="pl-0">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary sm:aspect-[16/9] lg:aspect-[21/9]">
              <Image
                src={slide.imageUrl}
                alt={slide.title}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-start justify-end p-8 sm:items-center sm:justify-center sm:text-center sm:p-12">
                <p className="text-xs font-medium tracking-[0.2em] text-white uppercase">
                  {slide.eyebrow}
                </p>
                <h1 className="mt-3 max-w-xl font-serif text-4xl text-white italic sm:text-5xl lg:text-6xl">
                  {slide.title}
                </h1>
                <p className="mt-3 max-w-md text-sm text-white/90 sm:text-base">
                  {slide.subtitle}
                </p>
                <Button
                  render={<Link href={slide.ctaHref} />}
                  size="lg"
                  className="mt-6 bg-white text-foreground hover:bg-white/90"
                >
                  {slide.ctaLabel}
                </Button>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-4 hidden opacity-0 transition-opacity group-hover/hero:opacity-100 sm:flex" />
      <CarouselNext className="right-4 hidden opacity-0 transition-opacity group-hover/hero:opacity-100 sm:flex" />

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 sm:bottom-6">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              "h-1.5 rounded-full bg-white/60 transition-all",
              current === i ? "w-6 bg-white" : "w-1.5"
            )}
          />
        ))}
      </div>
    </Carousel>
  );
}
