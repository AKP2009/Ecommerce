import Link from "next/link";
import { ProductCard } from "@/components/product/product-card";
import type { Product } from "@/lib/supabase/types";

export function ProductRail({
  title,
  subtitle,
  products,
  viewAllHref,
  wishlistedIds,
}: {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref?: string;
  wishlistedIds?: Set<string>;
}) {
  if (products.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl italic text-foreground sm:text-4xl">{title}</h2>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="hidden shrink-0 text-sm font-medium underline-offset-4 hover:underline sm:block"
          >
            View all
          </Link>
        )}
      </div>
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-x-4 sm:gap-y-8 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[46vw] shrink-0 snap-start sm:w-auto sm:shrink"
          >
            <ProductCard product={product} wishlisted={wishlistedIds?.has(product.id)} />
          </div>
        ))}
      </div>
      {viewAllHref && (
        <Link
          href={viewAllHref}
          className="mt-6 block text-center text-sm font-medium underline-offset-4 hover:underline sm:hidden"
        >
          View all
        </Link>
      )}
    </section>
  );
}
