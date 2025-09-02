import { Leaf, Droplets, ShieldCheck, Truck } from 'lucide-react';

const features = [
  {
    name: 'Clean Ingredients',
    description: 'Formulated without parabens, sulfates, or phthalates.',
    icon: Leaf,
  },
  {
    name: 'Science-Backed',
    description: 'Dermatologist-tested formulas for proven results.',
    icon: ShieldCheck,
  },
  {
    name: 'Intense Hydration',
    description: 'Harnessing the power of nature for supple skin.',
    icon: Droplets,
  },
  {
    name: 'Free Shipping',
    description: 'Enjoy complimentary shipping on all orders over $50.',
    icon: Truck,
  },
];

export default function USPs() {
  return (
    <div className="bg-background py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
            <p className="mt-2 text-3xl font-headline tracking-tight text-gray-900 sm:text-4xl">
                The Luminae Promise
            </p>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
                Confidence in every bottle. We are committed to transparency, quality, and results you can see and feel.
            </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-16">
                <dt className="text-base font-semibold leading-7 text-gray-900">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                    <feature.icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base leading-7 text-muted-foreground">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
