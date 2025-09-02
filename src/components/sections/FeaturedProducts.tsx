// This component will be used on the home page, which is a server component.
// To use hooks like useState for the quick view modal, we need a client component.
// So, this component is marked as "use client".
"use client";

import { useState } from 'react';
import { getFeaturedProducts } from '@/lib/data';
import type { Product } from '@/lib/data';
import ProductCard from '@/components/products/ProductCard';
import ProductQuickView from '@/components/products/ProductQuickView';

export default function FeaturedProducts() {
  const products = getFeaturedProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
  }

  return (
    <section className="bg-secondary py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-headline text-foreground sm:text-4xl">Featured Collection</h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Handpicked essentials that embody our commitment to luxury and performance.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={handleQuickView} />
          ))}
        </div>
      </div>
      {selectedProduct && <ProductQuickView product={selectedProduct} isOpen={!!selectedProduct} onOpenChange={closeQuickView} />}
    </section>
  );
}
