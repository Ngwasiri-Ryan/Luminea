import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function EditorialStrip() {
  return (
    <div className="relative bg-gray-800">
      <div className="h-80 w-full sm:h-96 lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-1/2">
        <Image
          className="h-full w-full object-cover"
          src="https://picsum.photos/960/1080"
          alt="Brand ethos"
          width={960}
          height={1080}
          data-ai-hint="serum texture"
        />
        <div className="absolute inset-0 bg-gray-800 opacity-60" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 md:py-28 lg:px-8 lg:py-32">
        <div className="lg:ml-auto lg:w-1/2 lg:pl-10">
          <p className="text-base font-semibold uppercase tracking-wider text-gray-300">Our Ethos</p>
          <h2 className="mt-2 text-3xl font-headline font-extrabold text-white sm:text-4xl">The Art of Skin Science</h2>
          <p className="mt-3 text-lg text-gray-300">
            We believe in the power of synergy. By combining the purest botanical extracts with clinically-proven active ingredients, we create formulas that are both gentle and profoundly effective. It's not just skincare; it's a ritual of self-care.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-gray-900">
              <Link href="/about">Learn Our Story</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
