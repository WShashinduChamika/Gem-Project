'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';

interface Slide {
  id: number;
  image: string;
  heading: string;
  subheading: string;
  primaryCTA: {
    text: string;
    href: string;
  };
  secondaryCTA: {
    text: string;
    href: string;
  };
}

const slides: Slide[] = [
  {
    id: 1,
    image: '/hero-slide-1.png',
    heading: 'Discover Premium Natural Gemstones',
    subheading: 'Certified, ethically sourced gemstones from Sri Lanka. Quality and authenticity in every stone.',
    primaryCTA: { text: 'Explore Collection', href: '/shop' },
    secondaryCTA: { text: 'Contact Us', href: '/contact' },
  },
  {
    id: 2,
    image: '/hero-slide-2.png',
    heading: 'Exquisite Sapphires & Rubies',
    subheading: 'Handpicked gemstones trusted by collectors and jewelers worldwide.',
    primaryCTA: { text: 'View Sapphires', href: '/shop/sapphire' },
    secondaryCTA: { text: 'Learn More', href: '/about' },
  },
  {
    id: 3,
    image: '/hero-slide-3.png',
    heading: 'Custom Gemstone Services',
    subheading: 'Expert consultation and certification for your perfect gemstone.',
    primaryCTA: { text: 'Get Started', href: '/shop' },
    secondaryCTA: { text: 'Contact Expert', href: '/contact' },
  },
];

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative w-full">
      <Carousel
        setApi={setApi}
        className="w-full"
        opts={{
          align: 'start',
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
            stopOnMouseEnter: true,
          }),
        ]}
      >
        <CarouselContent>
          {slides.map((slide, index) => (
            <CarouselItem key={slide.id}>
              <div className="relative h-[60vh] w-full md:h-[75vh] lg:h-[85vh]">
                {/* Background Image */}
                <Image
                  src={slide.image}
                  alt={`${slide.heading} - Premium gemstone collection`}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="100vw"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/40" />

                {/* Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8">
                    <div className="flex flex-col items-center space-y-6 text-center md:space-y-8">
                      {/* Heading - H1 only on first slide */}
                      {index === 0 ? (
                        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
                          {slide.heading}
                        </h1>
                      ) : (
                        <h2 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
                          {slide.heading}
                        </h2>
                      )}

                      {/* Subheading */}
                      <p className="max-w-2xl text-base leading-relaxed text-white/90 md:text-lg lg:text-xl">
                        {slide.subheading}
                      </p>

                      {/* CTA Buttons */}
                      <div className="flex flex-col gap-4 sm:flex-row">
                        <Link href={slide.primaryCTA.href}>
                          <Button
                            size="lg"
                            className="w-full rounded-xl bg-primary-blue px-8 py-6 text-base font-medium text-white transition-all duration-300 hover:bg-primary-hover hover:scale-105 sm:w-auto"
                          >
                            {slide.primaryCTA.text}
                          </Button>
                        </Link>
                        <Link href={slide.secondaryCTA.href}>
                          <Button
                            size="lg"
                            variant="outline"
                            className="w-full rounded-xl border-2 border-white bg-transparent px-8 py-6 text-base font-medium text-white transition-all duration-300 hover:bg-white/10 sm:w-auto"
                          >
                            {slide.secondaryCTA.text}
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Custom Navigation Arrows */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/30 md:left-8">
          <ChevronLeft className="h-6 w-6" />
          <span className="sr-only">Previous slide</span>
        </CarouselPrevious>
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/30 md:right-8">
          <ChevronRight className="h-6 w-6" />
          <span className="sr-only">Next slide</span>
        </CarouselNext>

        {/* Dot Indicators */}
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current
                  ? 'w-8 bg-primary-blue'
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>
    </section>
  );
}
