import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl italic text-foreground">Checkout</h1>
      <p className="mt-4 text-muted-foreground">
        Payments are coming soon. Once Razorpay is wired up, you&apos;ll be able to complete your
        order right here.
      </p>
      <Button size="lg" className="mt-8" render={<Link href="/cart" />}>
        Back to Cart
      </Button>
    </div>
  );
}
