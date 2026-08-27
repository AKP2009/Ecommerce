"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProfile, type ActionState } from "@/lib/actions/addresses";

export function ProfileDetailsForm({
  fullName,
  email,
  phoneNumber,
}: {
  fullName: string | null;
  email: string;
  phoneNumber: string | null;
}) {
  const [state, formAction, isPending] = useActionState<ActionState, FormData>(updateProfile, {});

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1.5">
        <Label htmlFor="full_name">Full Name</Label>
        <Input id="full_name" name="full_name" defaultValue={fullName ?? ""} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" value={email} disabled />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="phone_number">Phone Number</Label>
        <Input id="phone_number" name="phone_number" defaultValue={phoneNumber ?? ""} />
      </div>
      {state.error && <p className="text-sm text-destructive sm:col-span-2">{state.error}</p>}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>
    </form>
  );
}
