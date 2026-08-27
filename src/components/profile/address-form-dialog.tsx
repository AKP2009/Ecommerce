"use client";

import { useActionState, useState, type ReactElement } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { addAddress, updateAddress, type ActionState } from "@/lib/actions/addresses";
import type { Address } from "@/lib/supabase/types";

export function AddressFormDialog({
  address,
  trigger,
}: {
  address?: Address;
  trigger: ReactElement;
}) {
  const [open, setOpen] = useState(false);
  const action = address ? updateAddress.bind(null, address.id) : addAddress;
  const [state, formAction, isPending] = useActionState<ActionState, FormData>(action, {});

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl italic">
            {address ? "Edit Address" : "Add New Address"}
          </DialogTitle>
        </DialogHeader>
        <form
          action={async (formData) => {
            await formAction(formData);
            setOpen(false);
          }}
          className="space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="full_name">Full Name</Label>
              <Input id="full_name" name="full_name" defaultValue={address?.full_name} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input id="phone_number" name="phone_number" defaultValue={address?.phone_number} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="address_line_1">Address Line 1</Label>
            <Input id="address_line_1" name="address_line_1" defaultValue={address?.address_line_1} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="address_line_2">Address Line 2 (optional)</Label>
            <Input id="address_line_2" name="address_line_2" defaultValue={address?.address_line_2 ?? ""} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue={address?.city} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="state">State</Label>
              <Input id="state" name="state" defaultValue={address?.state} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pincode">Pincode</Label>
              <Input id="pincode" name="pincode" defaultValue={address?.pincode} required />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="address_type">Address Type</Label>
            <Select name="address_type" defaultValue={address?.address_type ?? "Home"}>
              <SelectTrigger id="address_type" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Home">Home</SelectItem>
                <SelectItem value="Work">Work</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2.5">
            <Checkbox id="is_default" name="is_default" defaultChecked={address?.is_default} />
            <Label htmlFor="is_default" className="font-normal">
              Set as default address
            </Label>
          </div>
          {state.error && <p className="text-sm text-destructive">{state.error}</p>}
          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? "Saving..." : "Save Address"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
