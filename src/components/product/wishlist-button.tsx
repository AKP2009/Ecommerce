"use client";

import { useTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { toggleWishlist } from "@/lib/actions/wishlist";

export function WishlistButton({
  productId,
  initialActive = false,
  className,
}: {
  productId: string;
  initialActive?: boolean;
  className?: string;
}) {
  const [active, setActive] = useState(initialActive);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      type="button"
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
      disabled={isPending}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        startTransition(async () => {
          const result = await toggleWishlist(productId);
          if (result.requiresLogin) {
            toast("Sign in to save items to your wishlist");
            router.push("/login");
            return;
          }
          setActive(Boolean(result.added));
          toast(result.added ? "Added to wishlist" : "Removed from wishlist");
        });
      }}
      className={cn(
        "flex size-9 items-center justify-center rounded-full bg-background/90 shadow-sm backdrop-blur transition-colors hover:bg-background disabled:opacity-60",
        className
      )}
    >
      <Heart
        className={cn(
          "size-4.5 transition-colors",
          active ? "fill-blush-foreground text-blush-foreground" : "text-foreground"
        )}
      />
    </button>
  );
}
