import { Suspense } from 'react';
import { getProducts } from '@/lib/data';
import ProductGrid from '@/components/products/ProductGrid';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductsPage() {
  const products = getProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-headline text-gray-900 sm:text-5xl">Our Collection</h1>
        <p className="mt-4 text-lg text-muted-foreground">Discover luxury, backed by science.</p>
      </div>
      <Suspense fallback={<ProductsPageSkeleton />}>
        <ProductGrid products={products} />
      </Suspense>
    </div>
  );
}

function ProductsPageSkeleton() {
  return (
    <div className="grid lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1">
        <Skeleton className="h-[500px] w-full" />
      </div>
      <div className="lg:col-span-3">
        <div className="flex justify-between items-center mb-6">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-10 w-48" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-96 w-full" />
          ))}
        </div>
      </div>
    </div>
  )
}
