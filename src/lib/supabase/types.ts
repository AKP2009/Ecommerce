export type ProfileRole = "customer" | "worker" | "admin";
export type AddressType = "Home" | "Work" | "Other";
export type FulfillmentStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

// NOTE: these must be `type` aliases, not `interface`s -- supabase-js's generic
// query-result inference silently resolves to `never` when Row/Insert/Update
// are declared as interfaces instead of object type literals.

export type Category = {
  id: string;
  name: string;
  slug: string;
  parent_category_id: string | null;
  image_url: string | null;
  display_order: number;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category_id: string | null;
  price: number;
  discount_price: number | null;
  stock_quantity: number;
  sizes: string[];
  colors: string[];
  image_urls: string[];
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
};

export type Profile = {
  id: string;
  full_name: string | null;
  phone_number: string | null;
  gender_preference: string | null;
  role: ProfileRole;
  created_at: string;
};

export type Address = {
  id: string;
  user_id: string;
  full_name: string;
  phone_number: string;
  address_line_1: string;
  address_line_2: string | null;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
  address_type: AddressType;
  created_at: string;
};

export type Cart = {
  id: string;
  user_id: string;
  created_at: string;
};

export type CartItem = {
  id: string;
  cart_id: string;
  product_id: string;
  size: string | null;
  color: string | null;
  quantity: number;
  created_at: string;
};

export type Wishlist = {
  id: string;
  user_id: string;
  product_id: string;
  created_at: string;
};

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: "13.0.5";
  };
  public: {
    Tables: {
      categories: {
        Row: Category;
        Insert: Omit<Category, "id" | "created_at"> & { id?: string };
        Update: Partial<Omit<Category, "id">>;
        Relationships: [];
      };
      products: {
        Row: Product;
        Insert: Omit<Product, "id" | "created_at"> & { id?: string };
        Update: Partial<Omit<Product, "id">>;
        Relationships: [];
      };
      profiles: {
        Row: Profile;
        Insert: Omit<Profile, "created_at"> & { created_at?: string };
        Update: Partial<Omit<Profile, "id">>;
        Relationships: [];
      };
      addresses: {
        Row: Address;
        Insert: Omit<Address, "id" | "created_at"> & { id?: string };
        Update: Partial<Omit<Address, "id">>;
        Relationships: [];
      };
      carts: {
        Row: Cart;
        Insert: Omit<Cart, "id" | "created_at"> & { id?: string };
        Update: Partial<Omit<Cart, "id">>;
        Relationships: [];
      };
      cart_items: {
        Row: CartItem;
        Insert: Omit<CartItem, "id" | "created_at"> & { id?: string };
        Update: Partial<Omit<CartItem, "id">>;
        Relationships: [];
      };
      wishlists: {
        Row: Wishlist;
        Insert: Omit<Wishlist, "id" | "created_at"> & { id?: string };
        Update: Partial<Omit<Wishlist, "id">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
