import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProductBySlug, getRelatedProducts } from "@/lib/data/products";
import { getCategoryById, getCategoryBreadcrumb } from "@/lib/data/categories";
import { getWishlistProductIds } from "@/lib/data/wishlist";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ImageGallery } from "@/components/product/image-gallery";
import { Price } from "@/components/product/price";
import { WishlistButton } from "@/components/product/wishlist-button";
import { AddToCartForm } from "@/components/product/add-to-cart-form";
import { ProductRail } from "@/components/product/product-rail";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product?.name ?? "Product" };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, wishlistedIds] = await Promise.all([
    getRelatedProducts(product.category_id, product.id),
    getWishlistProductIds(),
  ]);

  let breadcrumbItems: { label: string; href: string }[] = [];
  if (product.category_id) {
    const category = await getCategoryById(product.category_id);
    if (category) {
      const chain = await getCategoryBreadcrumb(category);
      breadcrumbItems = chain.map((c) => ({ label: c.name, href: `/category/${c.slug}` }));
    }
  }

  return (
    <div>
      <Breadcrumbs
        items={[...breadcrumbItems, { label: product.name }]}
      />
      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <ImageGallery images={product.image_urls} alt={product.name} />

          <div>
            <h1 className="font-serif text-3xl italic text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-3 flex items-center gap-3">
              <Price price={product.price} discountPrice={product.discount_price} size="lg" />
              <WishlistButton
                productId={product.id}
                initialActive={wishlistedIds.has(product.id)}
                className="static ml-auto"
              />
            </div>

            <div className="mt-8">
              <AddToCartForm
                productId={product.id}
                sizes={product.sizes}
                colors={product.colors}
                inStock={product.stock_quantity > 0}
              />
            </div>

            <Tabs defaultValue="description" className="mt-10">
              <TabsList>
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="care">Fabric &amp; Care</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="text-sm leading-relaxed text-muted-foreground">
                {product.description ?? "No description available."}
              </TabsContent>
              <TabsContent value="care" className="text-sm leading-relaxed text-muted-foreground">
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Machine wash cold with similar colors</li>
                  <li>Do not bleach</li>
                  <li>Iron on low heat, avoid direct contact with prints</li>
                  <li>Line dry in shade</li>
                </ul>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <ProductRail
        title="You May Also Like"
        products={related}
        wishlistedIds={wishlistedIds}
      />
    </div>
  );
}
