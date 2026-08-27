import { createClient } from "@/lib/supabase/server";
import type { Category } from "@/lib/supabase/types";

export interface CategoryWithChildren extends Category {
  children: Category[];
}

/** Top-level categories (Clothing, Accessories) with their subcategories, for nav + homepage. */
export async function getCategoryTree(): Promise<CategoryWithChildren[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("display_order", { ascending: true });

  if (error || !data) return [];

  const parents = data.filter((c) => !c.parent_category_id);
  return parents.map((parent) => ({
    ...parent,
    children: data.filter((c) => c.parent_category_id === parent.id),
  }));
}

export async function getCategoryById(id: string): Promise<Category | null> {
  const supabase = await createClient();
  const { data } = await supabase.from("categories").select("*").eq("id", id).maybeSingle();
  return data ?? null;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();
  return data ?? null;
}

/** Returns [parent, category] or just [category] if it's already top-level. */
export async function getCategoryBreadcrumb(category: Category): Promise<Category[]> {
  if (!category.parent_category_id) return [category];
  const supabase = await createClient();
  const { data: parent } = await supabase
    .from("categories")
    .select("*")
    .eq("id", category.parent_category_id)
    .maybeSingle();
  return parent ? [parent, category] : [category];
}

/** A category id plus, if it's a parent, all of its children's ids -- for "show everything under Clothing". */
export async function getCategoryAndDescendantIds(category: Category): Promise<string[]> {
  if (category.parent_category_id) return [category.id];
  const supabase = await createClient();
  const { data } = await supabase
    .from("categories")
    .select("id")
    .eq("parent_category_id", category.id);
  return [category.id, ...(data?.map((c) => c.id) ?? [])];
}
