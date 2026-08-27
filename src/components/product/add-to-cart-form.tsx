"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { addToCart } from "@/lib/actions/cart";
import { SizeGuideDialog } from "@/components/product/size-guide-dialog";

export function AddToCartForm({
  productId,
  sizes,
  colors,
  inStock,
}: {
  productId: string;
  sizes: string[];
  colors: string[];
  inStock: boolean;
}) {
  const [size, setSize] = useState<string | null>(sizes[0] ?? null);
  const [color, setColor] = useState<string | null>(colors[0] ?? null);
  const [quantity, setQuantity] = useState(1);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  function handleAdd(redirectToCheckout: boolean) {
    startTransition(async () => {
      const result = await addToCart(productId, size, color, quantity);
      if (result.requiresLogin) {
        toast("Sign in to add items to your cart");
        router.push("/login");
        return;
      }
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Added to cart");
      if (redirectToCheckout) router.push("/checkout");
    });
  }

  return (
    <div className="space-y-6">
      {sizes.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Size</span>
            <SizeGuideDialog />
          </div>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  "min-w-11 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                  size === s
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <span className="mb-2 block text-sm font-medium text-foreground">Color</span>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                  color === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary"
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <span className="mb-2 block text-sm font-medium text-foreground">Quantity</span>
        <div className="inline-flex items-center rounded-full border border-border">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="flex size-10 items-center justify-center text-foreground"
          >
            <Minus className="size-4" />
          </button>
          <span className="w-8 text-center text-sm font-medium">{quantity}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => Math.min(10, q + 1))}
            className="flex size-10 items-center justify-center text-foreground"
          >
            <Plus className="size-4" />
          </button>
        </div>
      </div>

      {!inStock ? (
        <Button size="lg" disabled className="w-full">
          Out of Stock
        </Button>
      ) : (
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            size="lg"
            variant="outline"
            disabled={isPending}
            onClick={() => handleAdd(false)}
            className="flex-1"
          >
            Add to Cart
          </Button>
          <Button size="lg" disabled={isPending} onClick={() => handleAdd(true)} className="flex-1">
            Buy Now
          </Button>
        </div>
      )}
    </div>
  );
}
