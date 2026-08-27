"use client";

import { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { formatPrice } from "@/lib/utils";

export interface Facets {
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  colors: string[];
}

const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "popularity", label: "Popularity" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

function useFilterState(facets: Facets) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const sort = searchParams.get("sort") ?? "newest";
  const sizes = searchParams.get("sizes")?.split(",").filter(Boolean) ?? [];
  const colors = searchParams.get("colors")?.split(",").filter(Boolean) ?? [];
  const minPrice = Number(searchParams.get("minPrice") ?? facets.minPrice);
  const maxPrice = Number(searchParams.get("maxPrice") ?? facets.maxPrice);

  function push(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (value === null || value === "") params.delete(key);
      else params.set(key, value);
    }
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  }

  function toggleListParam(key: "sizes" | "colors", value: string, current: string[]) {
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    push({ [key]: next.join(",") || null });
  }

  function clearAll() {
    router.push(pathname);
  }

  return { sort, sizes, colors, minPrice, maxPrice, push, toggleListParam, clearAll };
}

function FilterControls({ facets }: { facets: Facets }) {
  const { sort, sizes, colors, minPrice, maxPrice, push, toggleListParam, clearAll } =
    useFilterState(facets);
  const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-medium text-foreground">Sort By</h3>
        <Select value={sort} onValueChange={(value) => push({ sort: value })}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="mb-4 text-sm font-medium text-foreground">Price</h3>
        <Slider
          min={facets.minPrice}
          max={facets.maxPrice}
          value={priceRange}
          onValueChange={(value) => setPriceRange(value as number[])}
          onValueCommitted={(value) => {
            const [lo, hi] = value as number[];
            push({ minPrice: String(lo), maxPrice: String(hi) });
          }}
        />
        <div className="mt-2 flex justify-between text-sm text-muted-foreground">
          <span>{formatPrice(priceRange[0])}</span>
          <span>{formatPrice(priceRange[1])}</span>
        </div>
      </div>

      {facets.sizes.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-medium text-foreground">Size</h3>
          <div className="flex flex-wrap gap-2">
            {facets.sizes.map((size) => {
              const active = sizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleListParam("sizes", size, sizes)}
                  className={`min-w-10 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-primary"
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {facets.colors.length > 0 && (
        <div>
          <h3 className="mb-3 text-sm font-medium text-foreground">Color</h3>
          <div className="space-y-2.5">
            {facets.colors.map((color) => {
              const id = `color-${color}`;
              return (
                <div key={color} className="flex items-center gap-2.5">
                  <Checkbox
                    id={id}
                    checked={colors.includes(color)}
                    onCheckedChange={() => toggleListParam("colors", color, colors)}
                  />
                  <Label htmlFor={id} className="text-sm font-normal text-foreground">
                    {color}
                  </Label>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <Button variant="outline" className="w-full" onClick={clearAll}>
        Clear Filters
      </Button>
    </div>
  );
}

export function FilterSidebar({ facets }: { facets: Facets }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">
        <FilterControls facets={facets} />
      </aside>

      <div className="mb-4 lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger render={<Button variant="outline" className="gap-2" />}>
            <SlidersHorizontal className="size-4" />
            Filters &amp; Sort
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters &amp; Sort</SheetTitle>
            </SheetHeader>
            <div className="px-4 pb-6">
              <FilterControls facets={facets} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
