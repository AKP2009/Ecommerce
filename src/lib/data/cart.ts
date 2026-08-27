import { createClient } from "@/lib/supabase/server";
import type { Product } from "@/lib/supabase/types";

export interface CartLine {
  id: string;
  product: Product;
  size: string | null;
  color: string | null;
  quantity: number;
}

export async function getCart(): Promise<{ cartId: string | null; items: CartLine[] }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { cartId: null, items: [] };

  const { data: cart } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!cart) return { cartId: null, items: [] };

  const { data: items } = await supabase
    .from("cart_items")
    .select("id, size, color, quantity, product_id")
    .eq("cart_id", cart.id);

  if (!items || items.length === 0) return { cartId: cart.id, items: [] };

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .in(
      "id",
      items.map((i) => i.product_id)
    );

  const productById = new Map((products ?? []).map((p) => [p.id, p]));

  const lines: CartLine[] = items
    .map((i) => {
      const product = productById.get(i.product_id);
      if (!product) return null;
      return { id: i.id, size: i.size, color: i.color, quantity: i.quantity, product };
    })
    .filter((line): line is CartLine => line !== null);

  return { cartId: cart.id, items: lines };
}

export async function getCartCount(): Promise<number> {
  const { items } = await getCart();
  return items.reduce((sum, i) => sum + i.quantity, 0);
}
