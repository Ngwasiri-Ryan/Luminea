import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold font-headline text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block xl:inline">Luminea –</span>{' '}
                <span className="block text-primary xl:inline">Unveil Your Natural Glow</span>
              </h1>
              <p className="mt-3 text-base text-muted-foreground sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Crafted with the purest ingredients, approved by dermatologists.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start items-center gap-4">
                <div className="rounded-full shadow">
                  <Button asChild size="lg" className="rounded-full">
                    <Link href="/products">
                      Shop Now
                    </Link>
                  </Button>
                </div>
                <div className="mt-3 sm:mt-0">
                    <Link href="/about" className="text-sm font-medium text-primary hover:underline">
                        Explore Ingredients
                    </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <div className="absolute inset-0 bg-gradient-to-br from-white to-secondary"></div>
         <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-2/3 w-2/3 bg-primary/30 rounded-full blur-3xl animate-glow"></div>
        </div>
        <Image
          className="relative h-56 w-full object-contain sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://picsum.photos/800/800"
          alt="Luxury skincare product"
          width={800}
          height={800}
          priority
          data-ai-hint="skincare bottle png"
        />
      </div>
    </section>
  );
}
