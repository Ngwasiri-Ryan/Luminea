"use client";

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import type { Product } from '@/lib/data';
import ProductFilters from './ProductFilters';
import ProductCard from './ProductCard';
import ProductQuickView from './ProductQuickView';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type ProductGridProps = {
  products: Product[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const [filters, setFilters] = useState({
    categories: searchParams.get('categories')?.split(',') || [],
    concerns: searchParams.get('concerns')?.split(',') || [],
    finishes: searchParams.get('finishes')?.split(',') || [],
    priceRange: (searchParams.get('price')?.split(',').map(Number) as [number, number]) || [0, 100],
  });
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popularity');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.categories.length > 0) params.set('categories', filters.categories.join(','));
    if (filters.concerns.length > 0) params.set('concerns', filters.concerns.join(','));
    if (filters.finishes.length > 0) params.set('finishes', filters.finishes.join(','));
    if (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 100) {
      params.set('price', filters.priceRange.join(','));
    }
    if (sortBy !== 'popularity') params.set('sort', sortBy);
    
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [filters, sortBy, pathname, router]);


  const handleFilterChange = (type: keyof typeof filters, value: string | [number, number]) => {
    setFilters(prev => {
      if (type === 'priceRange') {
        return { ...prev, priceRange: value as [number, number] };
      }
      const currentValues = prev[type as 'categories' | 'concerns' | 'finishes'];
      const newValues = currentValues.includes(value as string)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value as string];
      return { ...prev, [type]: newValues };
    });
  };

   const handleResetFilters = () => {
    setFilters({
      categories: [],
      concerns: [],
      finishes: [],
      priceRange: [0, 100],
    });
    setSortBy('popularity');
  };

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products];

    if (filters.categories.length > 0) {
      filtered = filtered.filter(p => filters.categories.includes(p.category));
    }
    if (filters.concerns.length > 0) {
      filtered = filtered.filter(p => filters.concerns.includes(p.concern));
    }
    if (filters.finishes.length > 0) {
      filtered = filtered.filter(p => filters.finishes.includes(p.finish));
    }
    filtered = filtered.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    switch (sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      case 'popularity':
      default:
        filtered.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
        break;
    }

    return filtered;
  }, [products, filters, sortBy]);

  return (
    <div className="grid lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1">
        <ProductFilters filters={filters} onFilterChange={handleFilterChange} onReset={handleResetFilters} />
      </div>
      <div className="lg:col-span-3">
        <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-muted-foreground">{filteredAndSortedProducts.length} results</p>
            <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="price_asc">Price: Low to High</SelectItem>
                    <SelectItem value="price_desc">Price: High to Low</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredAndSortedProducts.map(product => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
        {filteredAndSortedProducts.length === 0 && (
            <div className="text-center py-20 col-span-full">
                <h3 className="text-xl font-semibold">No Products Found</h3>
                <p className="text-muted-foreground mt-2">Try adjusting your filters to find what you're looking for.</p>
            </div>
        )}
      </div>
      {quickViewProduct && <ProductQuickView product={quickViewProduct} isOpen={!!quickViewProduct} onOpenChange={() => setQuickViewProduct(null)} />}
    </div>
  );
}
