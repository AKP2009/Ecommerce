import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";
import { CategoryGrid } from "@/components/home/category-grid";
import { ProductRail } from "@/components/product/product-rail";
import { getCategoryTree } from "@/lib/data/categories";
import { getFeaturedProducts, getNewArrivals } from "@/lib/data/products";
import { getWishlistProductIds } from "@/lib/data/wishlist";

const heroSlides: HeroSlide[] = [
  {
    eyebrow: "New Season",
    title: "The Festive Edit",
    subtitle: "Hand-embroidered kurtis and anarkalis, made for celebration.",
    ctaLabel: "Shop Ethnic Wear",
    ctaHref: "/category/ethnic-wear",
    imageUrl: "/images/hero/festive.jpg",
  },
  {
    eyebrow: "Up to 40% Off",
    title: "End of Season Sale",
    subtitle: "Dresses, tops and western wear at can't-miss prices.",
    ctaLabel: "Shop the Sale",
    ctaHref: "/category/western-wear",
    imageUrl: "/images/hero/sale.jpg",
  },
  {
    eyebrow: "New Arrivals",
    title: "Everyday Accessories",
    subtitle: "Jewelry, bags and footwear to finish every look.",
    ctaLabel: "Shop Accessories",
    ctaHref: "/category/accessories",
    imageUrl: "/images/hero/accessories.jpg",
  },
];

export default async function HomePage() {
  const [categoryTree, featured, newArrivals, wishlistedIds] = await Promise.all([
    getCategoryTree(),
    getFeaturedProducts(8),
    getNewArrivals(8),
    getWishlistProductIds(),
  ]);

  const allSubcategories = categoryTree.flatMap((c) => c.children);

  return (
    <div>
      <HeroCarousel slides={heroSlides} />
      <CategoryGrid categories={allSubcategories} />
      <ProductRail
        title="Trending Now"
        subtitle="Our most-loved pieces this week"
        products={featured}
        viewAllHref="/category/clothing"
        wishlistedIds={wishlistedIds}
      />
      <ProductRail
        title="New Arrivals"
        subtitle="Fresh off the rack"
        products={newArrivals}
        viewAllHref="/category/accessories"
        wishlistedIds={wishlistedIds}
      />
    </div>
  );
}
