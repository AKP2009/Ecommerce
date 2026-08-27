import { getCategoryTree } from "@/lib/data/categories";
import { getCartCount } from "@/lib/data/cart";
import { createClient } from "@/lib/supabase/server";
import { NavbarClient } from "@/components/layout/navbar-client";

export async function Navbar() {
  const supabase = await createClient();
  const [{ data: { user } }, categories, cartCount] = await Promise.all([
    supabase.auth.getUser(),
    getCategoryTree(),
    getCartCount(),
  ]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden bg-primary py-2 text-center text-xs font-medium tracking-wide text-primary-foreground sm:block">
        Free shipping on orders over ₹999 · Easy 14-day returns
      </div>
      <NavbarClient categories={categories} cartCount={cartCount} isLoggedIn={Boolean(user)} />
    </header>
  );
}
