export const ProductCardSkeleton = () => (
  <div className="card-product flex flex-col h-full overflow-hidden">
    <div className="aspect-square bg-muted animate-pulse" />
    <div className="p-2.5 space-y-2">
      <div className="h-3 bg-muted rounded animate-pulse" />
      <div className="h-3 w-2/3 bg-muted rounded animate-pulse" />
      <div className="h-4 w-1/2 bg-muted rounded animate-pulse" />
      <div className="h-2 w-1/3 bg-muted rounded animate-pulse" />
      <div className="h-8 bg-muted rounded animate-pulse mt-2" />
    </div>
  </div>
);

export const ProductGridSkeleton = ({ count = 12 }: { count?: number }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
    {Array.from({ length: count }).map((_, i) => <ProductCardSkeleton key={i} />)}
  </div>
);
