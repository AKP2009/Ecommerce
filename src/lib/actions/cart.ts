"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function getOrCreateCartId(): Promise<string | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: existing } = await supabase
    .from("carts")
    .select("id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (existing) return existing.id;

  const { data: created, error } = await supabase
    .from("carts")
    .insert({ user_id: user.id })
    .select("id")
    .single();
  if (error) return null;
  return created.id;
}

export async function addToCart(
  productId: string,
  size: string | null,
  color: string | null,
  quantity: number
): Promise<{ error?: string; requiresLogin?: boolean }> {
  const supabase = await createClient();
  const cartId = await getOrCreateCartId();
  if (!cartId) return { requiresLogin: true };

  let existingQuery = supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("cart_id", cartId)
    .eq("product_id", productId);
  existingQuery = size === null ? existingQuery.is("size", null) : existingQuery.eq("size", size);
  existingQuery = color === null ? existingQuery.is("color", null) : existingQuery.eq("color", color);
  const { data: existing } = await existingQuery.maybeSingle();

  if (existing) {
    await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id);
  } else {
    await supabase
      .from("cart_items")
      .insert({ cart_id: cartId, product_id: productId, size, color, quantity });
  }

  revalidatePath("/cart");
  revalidatePath("/", "layout");
  return {};
}

export async function updateCartItemQuantity(itemId: string, quantity: number) {
  const supabase = await createClient();
  if (quantity <= 0) {
    await supabase.from("cart_items").delete().eq("id", itemId);
  } else {
    await supabase.from("cart_items").update({ quantity }).eq("id", itemId);
  }
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}

export async function removeCartItem(itemId: string) {
  const supabase = await createClient();
  await supabase.from("cart_items").delete().eq("id", itemId);
  revalidatePath("/cart");
  revalidatePath("/", "layout");
}
