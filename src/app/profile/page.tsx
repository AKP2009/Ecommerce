import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { getAddresses } from "@/lib/data/addresses";
import { getWishlist } from "@/lib/data/wishlist";
import { ProfileDetailsForm } from "@/components/profile/profile-details-form";
import { AddressCard } from "@/components/profile/address-card";
import { AddressFormDialog } from "@/components/profile/address-form-dialog";
import { ProductGrid } from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/actions/auth";

export const metadata = { title: "My Account" };

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?next=/profile");

  const [{ data: profile }, addresses, wishlist] = await Promise.all([
    supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
    getAddresses(),
    getWishlist(),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-center justify-between">
        <h1 className="font-serif text-4xl italic text-foreground">My Account</h1>
        <form action={signOut}>
          <Button variant="outline" type="submit">
            Log Out
          </Button>
        </form>
      </div>

      <section className="mb-14">
        <h2 className="mb-5 text-lg font-medium text-foreground">Account Details</h2>
        <ProfileDetailsForm
          fullName={profile?.full_name ?? null}
          email={user.email ?? ""}
          phoneNumber={profile?.phone_number ?? null}
        />
      </section>

      <section className="mb-14">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-medium text-foreground">Saved Addresses</h2>
          <AddressFormDialog
            trigger={
              <Button variant="outline" size="sm" className="gap-1.5">
                <Plus className="size-4" />
                Add Address
              </Button>
            }
          />
        </div>
        {addresses.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            You haven&apos;t saved any addresses yet.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {addresses.map((address) => (
              <AddressCard key={address.id} address={address} />
            ))}
          </div>
        )}
      </section>

      <section className="mb-14">
        <h2 className="mb-5 text-lg font-medium text-foreground">Order History</h2>
        <p className="rounded-3xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
          No orders yet. Once checkout is live, your orders will show up here.
        </p>
      </section>

      <section>
        <h2 className="mb-5 text-lg font-medium text-foreground">Wishlist</h2>
        {wishlist.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
            <Link href="/" className="underline underline-offset-4">
              Browse products
            </Link>{" "}
            to add items to your wishlist.
          </p>
        ) : (
          <ProductGrid products={wishlist.map((w) => w.product)} wishlistedIds={new Set(wishlist.map((w) => w.product.id))} />
        )}
      </section>
    </div>
  );
}
