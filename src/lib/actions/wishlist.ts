"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function toggleWishlist(productId: string): Promise<{ requiresLogin?: boolean; added?: boolean }> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { requiresLogin: true };

  const { data: existing } = await supabase
    .from("wishlists")
    .select("id")
    .eq("user_id", user.id)
    .eq("product_id", productId)
    .maybeSingle();

  if (existing) {
    await supabase.from("wishlists").delete().eq("id", existing.id);
    revalidatePath("/", "layout");
    return { added: false };
  }

  await supabase.from("wishlists").insert({ user_id: user.id, product_id: productId });
  revalidatePath("/", "layout");
  return { added: true };
}
