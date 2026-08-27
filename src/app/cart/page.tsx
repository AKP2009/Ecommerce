import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCart } from "@/lib/data/cart";
import { CartItemRow } from "@/components/cart/cart-item-row";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";

export const metadata = { title: "Your Cart" };

export default async function CartPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/cart");

  const { items } = await getCart();

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discountedTotal = items.reduce(
    (sum, i) => sum + (i.product.discount_price ?? i.product.price) * i.quantity,
    0
  );
  const savings = subtotal - discountedTotal;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl italic text-foreground">Your cart is empty</h1>
        <p className="mt-3 text-muted-foreground">
          Looks like you haven&apos;t added anything yet. Let&apos;s fix that.
        </p>
        <Button size="lg" className="mt-6" render={<Link href="/" />}>
          Continue Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-8 font-serif text-4xl italic text-foreground">Your Cart</h1>
      <div className="grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {items.map((item) => (
            <CartItemRow key={item.id} item={item} />
          ))}
        </div>

        <div className="h-fit rounded-3xl border border-border bg-secondary/40 p-6">
          <h2 className="font-serif text-xl italic text-foreground">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-blush-foreground">
                <span>Discount</span>
                <span>-{formatPrice(savings)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span>
              <span>{discountedTotal >= 999 ? "Free" : formatPrice(99)}</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-medium text-foreground">
            <span>Estimated Total</span>
            <span>{formatPrice(discountedTotal >= 999 ? discountedTotal : discountedTotal + 99)}</span>
          </div>
          <Button size="lg" className="mt-6 w-full" render={<Link href="/checkout" />}>
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}
