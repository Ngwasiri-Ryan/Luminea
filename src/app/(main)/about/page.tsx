import Image from 'next/image';
import { Leaf, FlaskConical, HeartHandshake } from 'lucide-react';

const values = [
    {
      name: 'Ingredient Purity',
      description: 'We source only the highest quality, ethically-sourced botanicals and actives. Every ingredient is chosen for its specific purpose and proven efficacy.',
      icon: Leaf,
    },
    {
      name: 'Scientific Rigor',
      description: 'Our formulations are developed by expert chemists and backed by dermatological testing. We merge the best of nature with proven science for results you can trust.',
      icon: FlaskConical,
    },
    {
      name: 'Conscious Crafting',
      description: 'From recyclable packaging to cruelty-free testing, we are committed to making choices that are kind to your skin and to our planet.',
      icon: HeartHandshake,
    },
]

export default function AboutPage() {
  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
        <div className="text-center">
          <p className="text-base font-semibold text-primary uppercase tracking-wide">Our Story</p>
          <h1 className="mt-1 text-4xl font-headline font-extrabold text-gray-900 sm:text-5xl sm:tracking-tight lg:text-6xl">
            The Pursuit of Radiance
          </h1>
          <p className="max-w-xl mt-5 mx-auto text-xl text-muted-foreground">
            Luminae was born from a simple belief: skincare should be a moment of peaceful ritual, not a complicated routine.
          </p>
        </div>
      </div>
      
      <div className="relative">
        <div className="lg:mx-auto lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:grid-flow-col-dense lg:gap-24">
          <div className="px-4 max-w-xl mx-auto sm:px-6 lg:py-32 lg:max-w-none lg:mx-0 lg:px-0 lg:col-start-2">
            <div>
              <div className="mt-6">
                <h2 className="text-3xl font-headline font-extrabold tracking-tight text-gray-900">
                  From a Personal Passion to a Shared Philosophy
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Our founder, an aesthetician with a background in botany, grew frustrated with the industry's compromise between luxury and efficacy. She envisioned a line that didn't force a choice between clean ingredients and visible results.
                </p>
                <p className="mt-4 text-lg text-muted-foreground">
                  After years of research, Luminae came to life—a testament to the power of thoughtful formulation and the beauty of simplicity. Each product is a celebration of skin at its best.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 sm:mt-16 lg:mt-0 lg:col-start-1">
            <div className="px-4 lg:px-0 lg:pr-4 -ml-48 sm:pr-6 md:-ml-16 lg:relative lg:m-0 lg:h-full">
              <Image
                className="w-full rounded-2xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none"
                src="https://picsum.photos/800/1000"
                alt="Founder"
                width={800}
                height={1000}
                data-ai-hint="woman portrait"
              />
            </div>
          </div>
        </div>
      </div>

       <div className="bg-secondary py-24 sm:py-32 mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="mx-auto max-w-2xl lg:text-center">
                <p className="text-3xl font-headline tracking-tight text-gray-900 sm:text-4xl">
                    Our Core Values
                </p>
                <p className="mt-6 text-lg leading-8 text-muted-foreground">
                    These principles guide every decision we make, from formulation to final product.
                </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                {values.map((value) => (
                <div key={value.name} className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                        <value.icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                    <dt className="mt-4 font-semibold text-gray-900">{value.name}</dt>
                    <dd className="mt-2 text-muted-foreground">{value.description}</dd>
                </div>
                ))}
            </dl>
            </div>
        </div>
        </div>
    </div>
  );
}
