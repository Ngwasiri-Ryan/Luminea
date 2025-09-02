import { getTestimonials } from "@/lib/data";
import TestimonialCard from "@/components/TestimonialCard";

export default function TestimonialsPage() {
  const testimonials = getTestimonials();

  return (
    <div className="bg-secondary py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
            <h1 className="text-4xl font-headline text-gray-900 sm:text-5xl">
                Community Voices
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Real stories from our radiant community. Discover the results and experiences that make Luminae special.
            </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.id}-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
}
