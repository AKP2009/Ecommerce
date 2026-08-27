-- ============================================================================
-- seed.sql
-- Demo categories + products for local/dev review.
-- Images are real stock photos (Unsplash, free license) downloaded into
-- /public/images and served by the Next.js app itself -- swap these for real
-- Cloudflare R2 URLs once product photography exists.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Top-level categories
-- ----------------------------------------------------------------------------
insert into public.categories (name, slug, image_url, display_order) values
  ('Clothing', 'clothing', '/images/categories/clothing.jpg', 1),
  ('Accessories', 'accessories', '/images/categories/accessories.jpg', 2);

-- ----------------------------------------------------------------------------
-- Clothing subcategories
-- ----------------------------------------------------------------------------
insert into public.categories (name, slug, parent_category_id, image_url, display_order)
select v.name, v.slug, c.id, v.image_url, v.display_order
from (values
  ('Kurtis', 'kurtis', '/images/categories/kurtis.jpg', 1),
  ('Dresses', 'dresses', '/images/categories/dresses.jpg', 2),
  ('Tops', 'tops', '/images/categories/tops.jpg', 3),
  ('Sarees', 'sarees', '/images/categories/sarees.jpg', 4),
  ('Ethnic Wear', 'ethnic-wear', '/images/categories/ethnic-wear.jpg', 5),
  ('Western Wear', 'western-wear', '/images/categories/western-wear.jpg', 6),
  ('Bottoms & Jeans', 'bottoms-jeans', '/images/categories/bottoms-jeans.jpg', 7)
) as v(name, slug, image_url, display_order)
cross join (select id from public.categories where slug = 'clothing') as c;

-- ----------------------------------------------------------------------------
-- Accessories subcategories
-- ----------------------------------------------------------------------------
insert into public.categories (name, slug, parent_category_id, image_url, display_order)
select v.name, v.slug, c.id, v.image_url, v.display_order
from (values
  ('Jewelry', 'jewelry', '/images/categories/jewelry.jpg', 1),
  ('Bags', 'bags', '/images/categories/bags.jpg', 2),
  ('Footwear', 'footwear', '/images/categories/footwear.jpg', 3),
  ('Watches', 'watches', '/images/categories/watches.jpg', 4),
  ('Hair Accessories', 'hair-accessories', '/images/categories/hair-accessories.jpg', 5)
) as v(name, slug, image_url, display_order)
cross join (select id from public.categories where slug = 'accessories') as c;

-- ----------------------------------------------------------------------------
-- Products
-- ----------------------------------------------------------------------------
insert into public.products
  (name, slug, description, category_id, price, discount_price, stock_quantity, sizes, colors, image_urls, is_featured, is_active)
select
  v.name, v.slug, v.description,
  (select id from public.categories where slug = v.category_slug),
  v.price, v.discount_price, v.stock_quantity, v.sizes, v.colors, v.image_urls, v.is_featured, true
from (values
  ('Floral Ivory Cotton Kurti', 'floral-ivory-cotton-kurti',
   'A relaxed-fit cotton kurti with hand block floral print. Breathable fabric, perfect for everyday wear.',
   'kurtis', 1299.00, 999.00, 40, array['XS','S','M','L','XL'], array['Ivory','Blush'],
   array['/images/products/kurti-1-a.jpg','/images/products/kurti-1-b.jpg'],
   true),
  ('Mustard Yellow Anarkali Kurti', 'mustard-yellow-anarkali-kurti',
   'Flowy anarkali-style kurti in mustard yellow with delicate thread embroidery at the neckline.',
   'kurtis', 1799.00, null, 25, array['S','M','L','XL'], array['Mustard','Rust'],
   array['/images/products/kurti-2-a.jpg','/images/products/kurti-2-b.jpg'],
   false),

  ('Wrap Midi Dress in Terracotta', 'wrap-midi-dress-terracotta',
   'A figure-flattering wrap midi dress in a warm terracotta hue, finished with a self-tie waist belt.',
   'dresses', 2199.00, 1799.00, 30, array['XS','S','M','L'], array['Terracotta'],
   array['/images/products/dress-1-a.jpg','/images/products/dress-1-b.jpg'],
   true),
  ('Floral Chiffon Maxi Dress', 'floral-chiffon-maxi-dress',
   'Lightweight chiffon maxi dress with an all-over floral print and flutter sleeves.',
   'dresses', 2999.00, null, 18, array['S','M','L','XL'], array['Pink Floral'],
   array['/images/products/dress-2-a.jpg','/images/products/dress-2-b.jpg'],
   false),

  ('Ruffle Sleeve Blouse', 'ruffle-sleeve-blouse',
   'A soft satin blouse with ruffle sleeve detailing, tailored for a polished silhouette.',
   'tops', 899.00, 699.00, 50, array['XS','S','M','L','XL'], array['Cream','Black'],
   array['/images/products/top-1-a.jpg','/images/products/top-1-b.jpg'],
   false),
  ('Off-Shoulder Linen Top', 'off-shoulder-linen-top',
   'Breezy linen-blend off-shoulder top, ideal for warm-weather layering.',
   'tops', 1099.00, null, 35, array['S','M','L'], array['White','Sage'],
   array['/images/products/top-2-a.jpg','/images/products/top-2-b.jpg'],
   false),

  ('Banarasi Silk Saree - Maroon', 'banarasi-silk-saree-maroon',
   'Traditional Banarasi silk saree in deep maroon with intricate gold zari weaving throughout.',
   'sarees', 4999.00, 3999.00, 15, array['Free Size'], array['Maroon'],
   array['/images/products/saree-1-a.jpg','/images/products/saree-1-b.jpg'],
   true),
  ('Pastel Georgette Saree', 'pastel-georgette-saree',
   'Effortless georgette saree in a soft pastel shade with a contrast embroidered border.',
   'sarees', 2499.00, null, 22, array['Free Size'], array['Powder Blue','Blush'],
   array['/images/products/saree-2-a.jpg','/images/products/saree-2-b.jpg'],
   false),

  ('Embroidered Anarkali Suit Set', 'embroidered-anarkali-suit-set',
   'A 3-piece anarkali suit set with embroidered kurta, churidar, and dupatta.',
   'ethnic-wear', 3499.00, 2799.00, 20, array['S','M','L','XL'], array['Emerald','Wine'],
   array['/images/products/ethnic-1-a.jpg','/images/products/ethnic-1-b.jpg'],
   false),
  ('Chikankari Palazzo Set', 'chikankari-palazzo-set',
   'Hand chikankari embroidered kurta paired with matching palazzo pants.',
   'ethnic-wear', 2199.00, null, 28, array['S','M','L','XL'], array['White'],
   array['/images/products/ethnic-2-a.jpg','/images/products/ethnic-2-b.jpg'],
   false),

  ('Tailored Blazer Dress', 'tailored-blazer-dress',
   'A sharply tailored blazer dress with a cinched waist, perfect for evening occasions.',
   'western-wear', 2799.00, 2299.00, 20, array['XS','S','M','L'], array['Black','Camel'],
   array['/images/products/western-1-a.jpg','/images/products/western-1-b.jpg'],
   true),
  ('Denim Shirt Dress', 'denim-shirt-dress',
   'Classic denim shirt dress with a belted waist and button-down front.',
   'western-wear', 1899.00, null, 33, array['S','M','L','XL'], array['Light Wash'],
   array['/images/products/western-2-a.jpg','/images/products/western-2-b.jpg'],
   false),

  ('High-Rise Straight Jeans', 'high-rise-straight-jeans',
   'Everyday high-rise straight-leg jeans in a versatile mid-blue wash.',
   'bottoms-jeans', 1599.00, 1299.00, 45, array['26','28','30','32','34'], array['Mid Blue'],
   array['/images/products/jeans-1-a.jpg','/images/products/jeans-1-b.jpg'],
   false),
  ('Wide-Leg Palazzo Pants', 'wide-leg-palazzo-pants',
   'Flowy wide-leg palazzo pants in a lightweight crepe fabric.',
   'bottoms-jeans', 1299.00, null, 30, array['S','M','L','XL'], array['Beige','Black'],
   array['/images/products/jeans-2-a.jpg','/images/products/jeans-2-b.jpg'],
   false),

  ('Kundan Statement Necklace Set', 'kundan-statement-necklace-set',
   'Kundan and pearl statement necklace set with matching earrings, ideal for festive occasions.',
   'jewelry', 1899.00, 1499.00, 18, array['Free Size'], array['Gold'],
   array['/images/products/jewelry-1-a.jpg','/images/products/jewelry-1-b.jpg'],
   true),
  ('Gold-Plated Jhumka Earrings', 'gold-plated-jhumka-earrings',
   'Lightweight gold-plated jhumka earrings with a pearl drop.',
   'jewelry', 799.00, null, 40, array['Free Size'], array['Gold'],
   array['/images/products/jewelry-2-a.jpg','/images/products/jewelry-2-b.jpg'],
   false),

  ('Structured Tote Bag - Blush', 'structured-tote-bag-blush',
   'A structured faux-leather tote bag in blush pink with gold-tone hardware.',
   'bags', 2299.00, 1899.00, 24, array['Free Size'], array['Blush'],
   array['/images/products/bag-1-a.jpg','/images/products/bag-1-b.jpg'],
   false),
  ('Woven Sling Bag', 'woven-sling-bag',
   'Compact woven sling bag with an adjustable strap, great for everyday essentials.',
   'bags', 1499.00, null, 30, array['Free Size'], array['Tan'],
   array['/images/products/bag-2-a.jpg','/images/products/bag-2-b.jpg'],
   false),

  ('Block Heel Mules - Nude', 'block-heel-mules-nude',
   'Comfortable block heel mules in nude, finished with a subtle square toe.',
   'footwear', 1999.00, 1599.00, 26, array['5','6','7','8','9'], array['Nude'],
   array['/images/products/footwear-1-a.jpg','/images/products/footwear-1-b.jpg'],
   true),
  ('Embellished Juttis', 'embellished-juttis',
   'Traditional juttis embellished with mirror work and beading.',
   'footwear', 1299.00, null, 32, array['5','6','7','8','9'], array['Gold','Red'],
   array['/images/products/footwear-2-a.jpg','/images/products/footwear-2-b.jpg'],
   false),

  ('Minimalist Rose Gold Watch', 'minimalist-rose-gold-watch',
   'A slim, minimalist analog watch with a rose gold case and mesh strap.',
   'watches', 2999.00, 2499.00, 20, array['Free Size'], array['Rose Gold'],
   array['/images/products/watch-1-a.jpg','/images/products/watch-1-b.jpg'],
   false),
  ('Classic Leather Strap Watch', 'classic-leather-strap-watch',
   'Timeless round-dial watch with a genuine leather strap.',
   'watches', 2199.00, null, 22, array['Free Size'], array['Tan','Black'],
   array['/images/products/watch-2-a.jpg','/images/products/watch-2-b.jpg'],
   false),

  ('Pearl Hair Clip Set', 'pearl-hair-clip-set',
   'Set of 3 pearl-embellished hair clips for an elevated everyday look.',
   'hair-accessories', 399.00, null, 60, array['Free Size'], array['Pearl White'],
   array['/images/products/hair-1-a.jpg','/images/products/hair-1-b.jpg'],
   false),
  ('Satin Scrunchie Set (Pack of 3)', 'satin-scrunchie-set-pack-of-3',
   'Gentle-on-hair satin scrunchies in three soft, coordinating tones.',
   'hair-accessories', 349.00, 299.00, 70, array['Free Size'], array['Blush','Ivory','Sage'],
   array['/images/products/hair-2-a.jpg','/images/products/hair-2-b.jpg'],
   false)
) as v(name, slug, description, category_slug, price, discount_price, stock_quantity, sizes, colors, image_urls, is_featured);
