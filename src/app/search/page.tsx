import { getProducts } from "@/lib/data/products";
import { getWishlistProductIds } from "@/lib/data/wishlist";
import { ProductGrid } from "@/components/product/product-grid";

export const metadata = { title: "Search" };

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  const [{ products }, wishlistedIds] = await Promise.all([
    query ? getProducts({ search: query, perPage: 24 }) : Promise.resolve({ products: [], total: 0 }),
    getWishlistProductIds(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-2 font-serif text-3xl italic text-foreground">
        {query ? `Results for "${query}"` : "Search"}
      </h1>
      <p className="mb-8 text-sm text-muted-foreground">
        {query ? `${products.length} products found` : "Search for kurtis, sarees, bags and more."}
      </p>
      <ProductGrid products={products} wishlistedIds={wishlistedIds} />
    </div>
  );
}
