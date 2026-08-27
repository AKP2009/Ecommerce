import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/supabase/types";

export function ProductGrid({
  products,
  wishlistedIds,
}: {
  products: Product[];
  wishlistedIds?: Set<string>;
}) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-border bg-muted/40 py-24 text-center text-muted-foreground">
        No products found. Try adjusting your filters.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          wishlisted={wishlistedIds?.has(product.id)}
        />
      ))}
    </div>
  );
}
