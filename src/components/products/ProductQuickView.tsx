import Image from 'next/image';
import type { Product } from '@/lib/data';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import StarRating from './StarRating';
import { Button } from '@/components/ui/button';

type ProductQuickViewProps = {
  product: Product;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function ProductQuickView({ product, isOpen, onOpenChange }: ProductQuickViewProps) {
  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl grid-cols-1 md:grid-cols-2 gap-8 p-0">
        <div className="relative h-full">
          <Image
            src={`${product.image}?q=${product.id}`}
            alt={product.name}
            width={600}
            height={600}
            className="object-cover w-full h-full aspect-square rounded-l-lg"
            data-ai-hint="cosmetic product"
          />
        </div>
        <div className="p-8 flex flex-col">
            <DialogHeader>
              <DialogTitle className="text-3xl font-headline">{product.name}</DialogTitle>
              <div className="flex items-center gap-2 pt-2">
                <StarRating rating={product.rating} />
                <span className="text-sm text-muted-foreground">{product.reviewCount} reviews</span>
              </div>
              <p className="text-3xl font-semibold pt-2">${product.price.toFixed(2)}</p>
              <DialogDescription className="pt-4 text-base text-muted-foreground">{product.description}</DialogDescription>
            </DialogHeader>
            <div className="mt-auto pt-8">
                 <Button size="lg" className="w-full">Add to Bag</Button>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
