import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/supabase/types";

export async function getWishlist(): Promise<{ id: string; product: Product }[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data: rows } = await supabase
    .from("wishlists")
    .select("id, product_id")
    .eq("user_id", user.id);

  if (!rows || rows.length === 0) return [];

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .in(
      "id",
      rows.map((r) => r.product_id)
    );

  const productById = new Map((products ?? []).map((p) => [p.id, p]));

  return rows
    .map((r) => {
      const product = productById.get(r.product_id);
      return product ? { id: r.id, product } : null;
    })
    .filter((entry): entry is { id: string; product: Product } => entry !== null);
}

export async function getWishlistProductIds(): Promise<Set<string>> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new Set();

  const { data } = await supabase
    .from("wishlists")
    .select("product_id")
    .eq("user_id", user.id);

  return new Set((data ?? []).map((w) => w.product_id));
}
