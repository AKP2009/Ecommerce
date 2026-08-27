import { cn, discountPercent, formatPrice } from "@/lib/utils";

export function Price({
  price,
  discountPrice,
  size = "md",
  className,
}: {
  price: number;
  discountPrice: number | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const percent = discountPercent(price, discountPrice);
  const textSize = size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-base";
  const mutedSize = size === "lg" ? "text-base" : "text-sm";

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className={cn("font-medium text-foreground", textSize)}>
        {formatPrice(percent ? discountPrice! : price)}
      </span>
      {percent && (
        <>
          <span className={cn("text-muted-foreground line-through", mutedSize)}>
            {formatPrice(price)}
          </span>
          <span className={cn("font-medium text-blush-foreground", mutedSize)}>
            {percent}% off
          </span>
        </>
      )}
    </div>
  );
}
