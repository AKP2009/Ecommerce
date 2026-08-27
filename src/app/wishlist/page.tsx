import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getWishlist } from "@/lib/data/wishlist";
import { ProductGrid } from "@/components/product/product-grid";

export const metadata = { title: "Wishlist" };

export default async function WishlistPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/wishlist");

  const wishlist = await getWishlist();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-serif text-4xl italic text-foreground">Your Wishlist</h1>
      {wishlist.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-border py-16 text-center text-sm text-muted-foreground">
          Nothing saved yet.{" "}
          <Link href="/" className="underline underline-offset-4">
            Start browsing
          </Link>
        </p>
      ) : (
        <ProductGrid
          products={wishlist.map((w) => w.product)}
          wishlistedIds={new Set(wishlist.map((w) => w.product.id))}
        />
      )}
    </div>
  );
}
