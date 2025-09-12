import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import StarRating from './StarRating';
import { Plus, Eye, Heart, ShoppingCart, Sparkles } from 'lucide-react';
import { useState } from 'react';

type ProductCardProps = {
  product: Product;
  onQuickView: (product: Product) => void;
};

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 border-border/50 hover:border-primary/30 bg-card/80 backdrop-blur-sm"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardContent className="p-0">
        <div className="relative">
          {/* Image container */}
          <Link href={`/products/${product.id}`}>
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={`${product.image}?${product.id}`}
                alt={product.name}
                width={600}
                height={600}
                className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                data-ai-hint="cosmetic product"
              />
              
              {/* Image overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </Link>

          {/* Top badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full shadow-md">
                New
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-amber-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
                Bestseller
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <button
              onClick={() => setIsLiked(!isLiked)}
              className="p-2 bg-background/90 backdrop-blur-sm rounded-full shadow-md hover:bg-rose-50 transition-colors duration-300"
            >
              <Heart 
                className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : 'text-foreground'}`} 
              />
            </button>
          </div>

          {/* Quick view button */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)]">
            <Button
              variant="secondary"
              className="w-full opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 rounded-xl bg-background/95 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground border-border shadow-lg"
              onClick={() => onQuickView(product)}
            >
              <Eye className="w-4 h-4 mr-2" />
              Quick View
            </Button>
          </div>

          {/* Add to cart floating button */}
          <button className="absolute bottom-4 right-4 p-3 bg-primary text-primary-foreground rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-primary/90">
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
        
        {/* Product info */}
        <div className="p-5">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="font-headline text-lg font-semibold text-foreground line-clamp-1 mb-1">
                <Link href={`/products/${product.id}`} className="hover:text-primary transition-colors duration-300">
                  {product.name}
                </Link>
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-2">{product.shortDescription}</p>
            </div>
            
            {product.ingredientsHighlight && (
              <div className="flex-shrink-0 ml-3">
                <Sparkles className="w-4 h-4 text-amber-500" />
              </div>
            )}
          </div>

          <div className="flex justify-between items-center mt-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StarRating rating={product.rating} />
                <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground text-lg">${product.price.toFixed(2)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>

            {/* Mobile add to cart */}
            <button className="lg:hidden p-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors duration-300">
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Benefits tags */}
          {product.benefits && product.benefits.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {product.benefits.slice(0, 2).map((benefit, index) => (
                <span 
                  key={index}
                  className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
                >
                  {benefit}
                </span>
              ))}
              {product.benefits.length > 2 && (
                <span className="text-xs text-muted-foreground px-2 py-1">
                  +{product.benefits.length - 2} more
                </span>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}