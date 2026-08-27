-- ============================================================================
-- 0002_rls_policies.sql
-- Row Level Security for the storefront (customer-facing) schema.
--
-- Plain-language summary of what these policies do:
--   - categories & products: anyone (even signed-out visitors) can read them.
--     Only admins can write, once the admin role exists (Step 5). For now,
--     no INSERT/UPDATE/DELETE policy exists for anon/authenticated, so writes
--     are only possible via the service_role key (server-side), which bypasses
--     RLS entirely -- this is what the seed script and future admin API use.
--   - profiles: a user can only see and edit their own profile row.
--   - addresses, carts, cart_items, wishlists: a user can only see and modify
--     rows that belong to them (matched by user_id / via their own cart).
-- ============================================================================

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlists enable row level security;

-- ----------------------------------------------------------------------------
-- categories: public read
-- ----------------------------------------------------------------------------
create policy "categories are publicly readable"
  on public.categories for select
  to anon, authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- products: public read of active products only
-- ----------------------------------------------------------------------------
create policy "active products are publicly readable"
  on public.products for select
  to anon, authenticated
  using (is_active = true);

-- ----------------------------------------------------------------------------
-- profiles: a user can read/update only their own row
-- ----------------------------------------------------------------------------
create policy "users can view their own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

create policy "users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ----------------------------------------------------------------------------
-- addresses: fully scoped to the owning user
-- ----------------------------------------------------------------------------
create policy "users can view their own addresses"
  on public.addresses for select
  to authenticated
  using (auth.uid() = user_id);

create policy "users can insert their own addresses"
  on public.addresses for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "users can update their own addresses"
  on public.addresses for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "users can delete their own addresses"
  on public.addresses for delete
  to authenticated
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- carts: fully scoped to the owning user
-- ----------------------------------------------------------------------------
create policy "users can view their own cart"
  on public.carts for select
  to authenticated
  using (auth.uid() = user_id);

create policy "users can create their own cart"
  on public.carts for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "users can delete their own cart"
  on public.carts for delete
  to authenticated
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- cart_items: scoped via the parent cart's owner
-- ----------------------------------------------------------------------------
create policy "users can view items in their own cart"
  on public.cart_items for select
  to authenticated
  using (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id and carts.user_id = auth.uid()
    )
  );

create policy "users can add items to their own cart"
  on public.cart_items for insert
  to authenticated
  with check (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id and carts.user_id = auth.uid()
    )
  );

create policy "users can update items in their own cart"
  on public.cart_items for update
  to authenticated
  using (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id and carts.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id and carts.user_id = auth.uid()
    )
  );

create policy "users can remove items from their own cart"
  on public.cart_items for delete
  to authenticated
  using (
    exists (
      select 1 from public.carts
      where carts.id = cart_items.cart_id and carts.user_id = auth.uid()
    )
  );

-- ----------------------------------------------------------------------------
-- wishlists: fully scoped to the owning user
-- ----------------------------------------------------------------------------
create policy "users can view their own wishlist"
  on public.wishlists for select
  to authenticated
  using (auth.uid() = user_id);

create policy "users can add to their own wishlist"
  on public.wishlists for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "users can remove from their own wishlist"
  on public.wishlists for delete
  to authenticated
  using (auth.uid() = user_id);
