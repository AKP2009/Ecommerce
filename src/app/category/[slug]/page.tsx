import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCategoryAndDescendantIds,
  getCategoryBreadcrumb,
  getCategoryBySlug,
} from "@/lib/data/categories";
import { getProductFacets, getProducts, type SortOption } from "@/lib/data/products";
import { getWishlistProductIds } from "@/lib/data/wishlist";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { FilterSidebar } from "@/components/category/filter-sidebar";
import { ProductGrid } from "@/components/product/product-grid";
import { CategoryPagination } from "@/components/category/category-pagination";

const PER_PAGE = 12;

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return { title: category?.name ?? "Category" };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const sp = await searchParams;

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [breadcrumb, categoryIds] = await Promise.all([
    getCategoryBreadcrumb(category),
    getCategoryAndDescendantIds(category),
  ]);

  const page = Number(sp.page ?? 1);
  const sort = (sp.sort as SortOption) ?? "newest";
  const sizes = sp.sizes?.split(",").filter(Boolean);
  const colors = sp.colors?.split(",").filter(Boolean);
  const minPrice = sp.minPrice ? Number(sp.minPrice) : undefined;
  const maxPrice = sp.maxPrice ? Number(sp.maxPrice) : undefined;

  const [{ products, total }, facets, wishlistedIds] = await Promise.all([
    getProducts({ categoryIds, sort, sizes, colors, minPrice, maxPrice, page, perPage: PER_PAGE }),
    getProductFacets(categoryIds),
    getWishlistProductIds(),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  return (
    <div>
      <Breadcrumbs
        items={breadcrumb.map((c) => ({ label: c.name, href: `/category/${c.slug}` }))}
      />
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <h1 className="mb-8 font-serif text-4xl italic text-foreground">{category.name}</h1>
        <div className="flex gap-10">
          <FilterSidebar facets={facets} />
          <div className="flex-1">
            <p className="mb-6 text-sm text-muted-foreground">{total} products</p>
            <ProductGrid products={products} wishlistedIds={wishlistedIds} />
            <CategoryPagination currentPage={page} totalPages={totalPages} searchParams={sp} />
          </div>
        </div>
      </div>
    </div>
  );
}
