import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import StarRating from './StarRating';
import { Plus } from 'lucide-react';

type ProductCardProps = {
  product: Product;
  onQuickView: (product: Product) => void;
};

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border-none">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/products/${product.id}`}>
            <Image
              src={`${product.image}?${product.id}`}
              alt={product.name}
              width={600}
              height={600}
              className="object-cover w-full h-full aspect-square transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="cosmetic product"
            />
          </Link>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)]">
             <Button
                variant="secondary"
                className="w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"
                onClick={() => onQuickView(product)}
              >
                Quick View
              </Button>
          </div>
        </div>
        <div className="p-4 text-center">
          <h3 className="font-headline text-lg text-foreground truncate">
            <Link href={`/products/${product.id}`}>{product.name}</Link>
          </h3>
          <p className="text-muted-foreground text-sm mt-1">{product.shortDescription}</p>
          <div className="flex justify-center items-center gap-2 mt-2">
            <StarRating rating={product.rating} />
            <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
          </div>
          <p className="font-semibold text-foreground mt-2">${product.price.toFixed(2)}</p>
        </div>
      </CardContent>
    </Card>
  );
}
