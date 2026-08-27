"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, Heart, ShoppingBag, User } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import type { CategoryWithChildren } from "@/lib/data/categories";

export function NavbarClient({
  categories,
  cartCount,
  isLoggedIn,
}: {
  categories: CategoryWithChildren[];
  cartCount: number;
  isLoggedIn: boolean;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger
          render={<Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu" />}
        >
          <Menu className="size-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-80">
          <SheetHeader>
            <SheetTitle className="font-serif text-2xl italic">Clothes</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-1 px-4 pb-6">
            {categories.map((category) => (
              <div key={category.id} className="mb-2">
                <Link
                  href={`/category/${category.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-base font-medium text-foreground"
                >
                  {category.name}
                </Link>
                <div className="ml-3 flex flex-col">
                  {category.children.map((child) => (
                    <Link
                      key={child.id}
                      href={`/category/${child.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 text-sm text-muted-foreground"
                    >
                      {child.name}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-4 flex flex-col gap-1 border-t border-border pt-4">
              <Link href={isLoggedIn ? "/profile" : "/login"} onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium">
                {isLoggedIn ? "My Account" : "Sign In"}
              </Link>
              <Link href="/wishlist" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium">
                Wishlist
              </Link>
              <Link href="/cart" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium">
                Cart
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>

      <Link href="/" className="shrink-0 font-serif text-2xl italic text-foreground">
        Clothes
      </Link>

      <NavigationMenu className="hidden max-w-none justify-start lg:flex">
        <NavigationMenuList className="gap-1">
          {categories.map((category) => (
            <NavigationMenuItem key={category.id}>
              <NavigationMenuTrigger>{category.name}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-56 gap-1 p-2">
                  <li>
                    <NavigationMenuLink render={<Link href={`/category/${category.slug}`} className="font-medium" />}>
                      All {category.name}
                    </NavigationMenuLink>
                  </li>
                  {category.children.map((child) => (
                    <li key={child.id}>
                      <NavigationMenuLink render={<Link href={`/category/${child.slug}`} />}>
                        {child.name}
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <form action="/search" method="GET" className="ml-auto hidden max-w-sm flex-1 sm:block">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            name="q"
            placeholder="Search for kurtis, sarees, bags..."
            className="h-10 w-full rounded-full border border-border bg-secondary/60 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-ring focus:bg-background"
          />
        </div>
      </form>

      <div className="ml-auto flex items-center gap-1 sm:ml-0">
        <Button variant="ghost" size="icon" className="sm:hidden" aria-label="Search" render={<Link href="/search" />}>
          <Search className="size-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Account" render={<Link href={isLoggedIn ? "/profile" : "/login"} />}>
          <User className="size-5" />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Wishlist" render={<Link href="/wishlist" />}>
          <Heart className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Cart"
          className="relative"
          render={<Link href="/cart" />}
        >
          <ShoppingBag className="size-5" />
          {cartCount > 0 && (
            <span className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-blush-foreground text-[10px] font-medium text-white">
              {cartCount > 9 ? "9+" : cartCount}
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}
