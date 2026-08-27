"use client";

import { useTransition } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddressFormDialog } from "@/components/profile/address-form-dialog";
import { deleteAddress, setDefaultAddress } from "@/lib/actions/addresses";
import type { Address } from "@/lib/supabase/types";

export function AddressCard({ address }: { address: Address }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="rounded-3xl border border-border p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground">
            {address.address_type}
          </span>
          {address.is_default && (
            <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-medium text-blush-foreground">
              Default
            </span>
          )}
        </div>
        <div className="flex gap-1">
          <AddressFormDialog
            address={address}
            trigger={
              <Button variant="ghost" size="icon-sm" aria-label="Edit address">
                <Pencil className="size-4" />
              </Button>
            }
          />
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Delete address"
            disabled={isPending}
            onClick={() => startTransition(() => deleteAddress(address.id))}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
      <p className="mt-3 text-sm font-medium text-foreground">{address.full_name}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        {address.address_line_1}
        {address.address_line_2 ? `, ${address.address_line_2}` : ""}, {address.city},{" "}
        {address.state} {address.pincode}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{address.phone_number}</p>
      {!address.is_default && (
        <button
          disabled={isPending}
          onClick={() => startTransition(() => setDefaultAddress(address.id))}
          className="mt-3 text-xs font-medium text-foreground underline underline-offset-4"
        >
          Set as default
        </button>
      )}
    </div>
  );
}
