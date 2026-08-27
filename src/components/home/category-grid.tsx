import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/lib/supabase/types";

export function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="font-serif text-3xl italic text-foreground sm:text-4xl">
          Shop by Category
        </h2>
        <p className="mt-2 text-muted-foreground">
          Curated edits across clothing and accessories
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/category/${category.slug}`}
            className="group flex flex-col items-center gap-3"
          >
            <div className="relative aspect-square w-full overflow-hidden rounded-full bg-secondary">
              {category.image_url && (
                <Image
                  src={category.image_url}
                  alt={category.name}
                  fill
                  sizes="(min-width: 1024px) 15vw, 30vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}
            </div>
            <span className="text-sm font-medium text-foreground">{category.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
