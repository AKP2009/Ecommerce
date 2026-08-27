"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { AddressType } from "@/lib/supabase/types";

export interface ActionState {
  error?: string;
}

function readAddressForm(formData: FormData) {
  return {
    full_name: String(formData.get("full_name") ?? ""),
    phone_number: String(formData.get("phone_number") ?? ""),
    address_line_1: String(formData.get("address_line_1") ?? ""),
    address_line_2: String(formData.get("address_line_2") ?? "") || null,
    city: String(formData.get("city") ?? ""),
    state: String(formData.get("state") ?? ""),
    pincode: String(formData.get("pincode") ?? ""),
    address_type: (String(formData.get("address_type") ?? "Home") as AddressType),
    is_default: formData.get("is_default") === "on",
  };
}

export async function addAddress(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You must be signed in." };

  const values = readAddressForm(formData);

  if (values.is_default) {
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
  }

  const { error } = await supabase.from("addresses").insert({ ...values, user_id: user.id });
  if (error) return { error: error.message };

  revalidatePath("/profile");
  return {};
}

export async function updateAddress(id: string, _prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You must be signed in." };

  const values = readAddressForm(formData);

  if (values.is_default) {
    await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
  }

  const { error } = await supabase.from("addresses").update(values).eq("id", id);
  if (error) return { error: error.message };

  revalidatePath("/profile");
  return {};
}

export async function deleteAddress(id: string) {
  const supabase = await createClient();
  await supabase.from("addresses").delete().eq("id", id);
  revalidatePath("/profile");
}

export async function setDefaultAddress(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  await supabase.from("addresses").update({ is_default: false }).eq("user_id", user.id);
  await supabase.from("addresses").update({ is_default: true }).eq("id", id);
  revalidatePath("/profile");
}

export async function updateProfile(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "You must be signed in." };

  const full_name = String(formData.get("full_name") ?? "");
  const phone_number = String(formData.get("phone_number") ?? "");

  const { error } = await supabase
    .from("profiles")
    .update({ full_name, phone_number })
    .eq("id", user.id);
  if (error) return { error: error.message };

  revalidatePath("/profile");
  return {};
}
