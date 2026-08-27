import Image from "next/image";
import Link from "next/link";
import { Price } from "@/components/product/price";
import { WishlistButton } from "@/components/product/wishlist-button";
import type { Product } from "@/lib/supabase/types";

export function ProductCard({
  product,
  wishlisted = false,
}: {
  product: Product;
  wishlisted?: boolean;
}) {
  const [primaryImage, secondaryImage] = product.image_urls;

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-secondary">
        {primaryImage && (
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-opacity duration-300 group-hover:opacity-0"
          />
        )}
        {secondaryImage && (
          <Image
            src={secondaryImage}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
        <WishlistButton
          productId={product.id}
          initialActive={wishlisted}
          className="absolute top-3 right-3"
        />
        {product.discount_price && (
          <span className="absolute top-3 left-3 rounded-full bg-blush px-3 py-1 text-xs font-medium text-blush-foreground">
            Sale
          </span>
        )}
      </div>
      <div className="mt-3 space-y-1">
        <h3 className="truncate text-sm font-medium text-foreground">{product.name}</h3>
        <Price price={product.price} discountPrice={product.discount_price} size="sm" />
      </div>
    </Link>
  );
}
