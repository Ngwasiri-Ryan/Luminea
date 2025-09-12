// This component will be used on the home page, which is a server component.
// To use hooks like useState for the quick view modal, we need a client component.
// So, this component is marked as "use client".
"use client";

import { useState, useEffect } from 'react';
import { getFeaturedProducts } from '@/lib/data';
import type { Product } from '@/lib/data';
import ProductCard from '@/components/products/ProductCard';
import ProductQuickView from '@/components/products/ProductQuickView';
import { ArrowRight, Sparkles, Star, Award } from 'lucide-react';

export default function FeaturedProducts() {
  const products = getFeaturedProducts();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Animation trigger when component mounts
    setIsVisible(true);
  }, []);

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeQuickView = () => {
    setSelectedProduct(null);
  }

  return (
    <section className="relative bg-gradient-to-b from-background to-muted/30 py-24 sm:py-32 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-72 bg-gradient-to-r from-primary/5 to-accent/5 transform -skew-y-3 -translate-y-16"></div>
      <div className="absolute top-20 right-10 w-24 h-24 bg-primary/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Editor's Picks</span>
          </div>
          
          <h2 className="text-4xl font-headline font-bold text-foreground sm:text-5xl">
            Featured <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Collection</span>
          </h2>
          
          <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Handpicked essentials that embody our commitment to luxury, purity, and transformative results.
          </p>
          
          {/* Trust indicators */}
          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.9/5 Customer Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-primary" />
              <span>Dermatologist Approved</span>
            </div>
          </div>
        </div>
        
        <div className={`mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className={`transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <ProductCard 
                product={product} 
                onQuickView={handleQuickView} 
                elevated={true}
              />
            </div>
          ))}
        </div>
        
        {/* View all CTA */}
        <div className="mt-16 text-center">
          <button className="group inline-flex items-center gap-2 bg-foreground hover:bg-foreground/90 text-background font-medium rounded-full px-6 py-3 transition-all duration-300 shadow-lg hover:shadow-xl">
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <p className="mt-4 text-sm text-muted-foreground">
            Free shipping on all orders over $50
          </p>
        </div>
      </div>
      
      {selectedProduct && (
        <ProductQuickView 
          product={selectedProduct} 
          isOpen={!!selectedProduct} 
          onOpenChange={closeQuickView} 
        />
      )}
    </section>
  );
}