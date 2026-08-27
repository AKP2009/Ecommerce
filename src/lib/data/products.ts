import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/supabase/types";

export type SortOption = "newest" | "price-asc" | "price-desc" | "popularity";

export interface ProductFilters {
  categoryIds?: string[];
  minPrice?: number;
  maxPrice?: number;
  sizes?: string[];
  colors?: string[];
  sort?: SortOption;
  search?: string;
  page?: number;
  perPage?: number;
}

export interface ProductPage {
  products: Product[];
  total: number;
}

export async function getProducts(filters: ProductFilters = {}): Promise<ProductPage> {
  const supabase = await createClient();
  const page = filters.page ?? 1;
  const perPage = filters.perPage ?? 12;
  const from = (page - 1) * perPage;
  const to = from + perPage - 1;

  let query = supabase
    .from("products")
    .select("*", { count: "exact" })
    .eq("is_active", true);

  if (filters.categoryIds?.length) {
    query = query.in("category_id", filters.categoryIds);
  }
  if (filters.search) {
    query = query.ilike("name", `%${filters.search}%`);
  }
  if (filters.sizes?.length) {
    query = query.overlaps("sizes", filters.sizes);
  }
  if (filters.colors?.length) {
    query = query.overlaps("colors", filters.colors);
  }

  switch (filters.sort) {
    case "price-asc":
      query = query.order("discount_price", { ascending: true, nullsFirst: false })
        .order("price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false });
      break;
    case "popularity":
      query = query.order("is_featured", { ascending: false }).order("created_at", { ascending: false });
      break;
    case "newest":
    default:
      query = query.order("created_at", { ascending: false });
      break;
  }

  const { data, error, count } = await query.range(from, to);
  if (error || !data) return { products: [], total: 0 };

  // Price range filtering happens client-side of the query (post-fetch) since it depends
  // on coalesce(discount_price, price) which isn't filterable via the JS query builder directly.
  let products = data;
  if (filters.minPrice != null) {
    products = products.filter((p) => (p.discount_price ?? p.price) >= filters.minPrice!);
  }
  if (filters.maxPrice != null) {
    products = products.filter((p) => (p.discount_price ?? p.price) <= filters.maxPrice!);
  }

  return { products, total: count ?? products.length };
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(limit);
  return data ?? [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  return data ?? null;
}

export interface ProductFacets {
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  colors: string[];
}

export async function getProductFacets(categoryIds: string[]): Promise<ProductFacets> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("price, discount_price, sizes, colors")
    .eq("is_active", true)
    .in("category_id", categoryIds);

  if (!data || data.length === 0) {
    return { minPrice: 0, maxPrice: 5000, sizes: [], colors: [] };
  }

  const prices = data.map((p) => p.discount_price ?? p.price);
  const sizes = new Set<string>();
  const colors = new Set<string>();
  for (const p of data) {
    p.sizes.forEach((s) => sizes.add(s));
    p.colors.forEach((c) => colors.add(c));
  }

  return {
    minPrice: Math.floor(Math.min(...prices)),
    maxPrice: Math.ceil(Math.max(...prices)),
    sizes: Array.from(sizes).sort(),
    colors: Array.from(colors).sort(),
  };
}

export async function getRelatedProducts(categoryId: string | null, excludeId: string, limit = 8): Promise<Product[]> {
  if (!categoryId) return [];
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .eq("category_id", categoryId)
    .neq("id", excludeId)
    .limit(limit);
  return data ?? [];
}
