import { Card, CardContent } from "@/components/ui/card";
import StarRating from "@/components/products/StarRating";
import type { Testimonial } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type TestimonialCardProps = {
  testimonial: Testimonial;
};

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full rounded-2xl shadow-sm border-none bg-white">
      <CardContent className="flex flex-col justify-between h-full p-6">
        <div>
          <StarRating rating={testimonial.rating} />
          <p className="mt-4 text-muted-foreground italic">"{testimonial.quote}"</p>
        </div>
        <div className="mt-6 flex items-center gap-3">
          <Avatar>
            <AvatarImage src={testimonial.avatar.startsWith('http') ? testimonial.avatar : ''} />
            <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <p className="font-semibold text-sm text-foreground">{testimonial.name}</p>
        </div>
      </CardContent>
    </Card>
  );
}
