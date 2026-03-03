import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Container from '../layout/Container';

export default function HeroSection() {
  return (
    <section className="bg-white py-20 md:py-28 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center space-y-8 text-center lg:text-left">
            {/* Main Heading */}
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-dark-text md:text-5xl lg:text-6xl">
              Premium Natural Gemstones from{' '}
              <span className="text-primary-blue">Sri Lanka</span>
            </h1>

            {/* Supporting Paragraph */}
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted-text lg:mx-0">
              Discover certified, ethically sourced gemstones trusted by collectors and
              jewelers worldwide. Quality, authenticity, and beauty in every stone.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/shop">
                <Button className="gem-button-primary group w-full sm:w-auto">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button className="gem-button-secondary w-full sm:w-auto">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-sm text-muted-text lg:justify-start">
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-primary-blue"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>Certified Authentic</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-primary-blue"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-5 w-5 text-primary-blue"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span>Worldwide Shipping</span>
              </div>
            </div>
          </div>

          {/* Right Column - Hero Image */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.02] md:h-[500px] lg:h-[600px]">
              <Image
                src="/hero-gemstone.jpg"
                alt="Premium natural gemstones from Sri Lanka showcasing vibrant sapphires, rubies, and emeralds"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
              />
              {/* Decorative gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-tr from-primary-blue/10 to-transparent" />
            </div>

            {/* Decorative elements */}
            <div className="absolute -right-4 -top-4 -z-10 h-72 w-72 rounded-full bg-light-blue-bg opacity-50 blur-3xl" />
            <div className="absolute -bottom-4 -left-4 -z-10 h-72 w-72 rounded-full bg-primary-blue/10 opacity-50 blur-3xl" />
          </div>
        </div>
      </Container>
    </section>
  );
}
