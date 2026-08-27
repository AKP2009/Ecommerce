"use client";

import { useTransition } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { Price } from "@/components/product/price";
import { updateCartItemQuantity, removeCartItem } from "@/lib/actions/cart";
import type { CartLine } from "@/lib/data/cart";

export function CartItemRow({ item }: { item: CartLine }) {
  const [isPending, startTransition] = useTransition();
  const image = item.product.image_urls[0];

  return (
    <div className="flex gap-4 border-b border-border py-6 last:border-0">
      <Link href={`/product/${item.product.slug}`} className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-secondary sm:size-32">
        {image && (
          <Image src={image} alt={item.product.name} fill sizes="128px" className="object-cover" />
        )}
      </Link>

      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link href={`/product/${item.product.slug}`} className="text-sm font-medium text-foreground sm:text-base">
              {item.product.name}
            </Link>
            <p className="mt-1 text-xs text-muted-foreground">
              {[item.size, item.color].filter(Boolean).join(" / ")}
            </p>
          </div>
          <button
            aria-label="Remove item"
            disabled={isPending}
            onClick={() => startTransition(() => removeCartItem(item.id))}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex items-end justify-between">
          <div className="inline-flex items-center rounded-full border border-border">
            <button
              aria-label="Decrease quantity"
              disabled={isPending}
              onClick={() => startTransition(() => updateCartItemQuantity(item.id, item.quantity - 1))}
              className="flex size-8 items-center justify-center text-foreground"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
            <button
              aria-label="Increase quantity"
              disabled={isPending}
              onClick={() => startTransition(() => updateCartItemQuantity(item.id, item.quantity + 1))}
              className="flex size-8 items-center justify-center text-foreground"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <Price
            price={item.product.price * item.quantity}
            discountPrice={
              item.product.discount_price ? item.product.discount_price * item.quantity : null
            }
            size="sm"
          />
        </div>
      </div>
    </div>
  );
}
