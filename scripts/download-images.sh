#!/bin/bash
set -e
BASE=/c/projects/Clothing_web/public/images

dl() {
  local id="$1" out="$2" w="$3" h="$4"
  curl -sL -o "$out" "https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80"
  echo "downloaded $out ($(stat -c%s "$out" 2>/dev/null || echo 0) bytes)"
}

mkdir -p "$BASE/products" "$BASE/categories" "$BASE/hero"

# ---- Products (900x1200) ----
dl "photo-1741847639057-b51a25d42892" "$BASE/products/kurti-1-a.jpg" 900 1200
dl "photo-1503160865267-af4660ce7bf2" "$BASE/products/kurti-1-b.jpg" 900 1200
dl "photo-1708534246051-7f47b279e94b" "$BASE/products/kurti-2-a.jpg" 900 1200
dl "photo-1708534246055-d7b149acb731" "$BASE/products/kurti-2-b.jpg" 900 1200

dl "photo-1602303894456-398ce544d90b" "$BASE/products/dress-1-a.jpg" 900 1200
dl "photo-1786865573964-4da881ffd53c" "$BASE/products/dress-1-b.jpg" 900 1200
dl "photo-1717835558722-c823016e6c57" "$BASE/products/dress-2-a.jpg" 900 1200
dl "photo-1602303832953-05d841ee21f7" "$BASE/products/dress-2-b.jpg" 900 1200

dl "photo-1761117228880-df2425bd70da" "$BASE/products/top-1-a.jpg" 900 1200
dl "photo-1765365353704-ed0b6e1b11c2" "$BASE/products/top-1-b.jpg" 900 1200
dl "photo-1680690517143-d813ac08cd13" "$BASE/products/top-2-a.jpg" 900 1200
dl "photo-1611235116156-0cbda6649efb" "$BASE/products/top-2-b.jpg" 900 1200

dl "photo-1654764746225-e63f5e90facd" "$BASE/products/saree-1-a.jpg" 900 1200
dl "photo-1610189012906-4c0aa9b9781e" "$BASE/products/saree-1-b.jpg" 900 1200
dl "photo-1693023656257-87c142566ad3" "$BASE/products/saree-2-a.jpg" 900 1200
dl "photo-1710967074868-2041e4f44c17" "$BASE/products/saree-2-b.jpg" 900 1200

dl "photo-1571908599407-cdb918ed83bf" "$BASE/products/ethnic-1-a.jpg" 900 1200
dl "photo-1571587289339-cb7da03fb5a6" "$BASE/products/ethnic-1-b.jpg" 900 1200
dl "photo-1571908599538-7e1e6e92b064" "$BASE/products/ethnic-2-a.jpg" 900 1200
dl "photo-1610048869310-d889ff25c374" "$BASE/products/ethnic-2-b.jpg" 900 1200

dl "photo-1608234808654-2a8875faa7fd" "$BASE/products/western-1-a.jpg" 900 1200
dl "photo-1584273143981-41c073dfe8f8" "$BASE/products/western-1-b.jpg" 900 1200
dl "photo-1475178626620-a4d074967452" "$BASE/products/western-2-a.jpg" 900 1200
dl "photo-1554062614-6da4fa67725a" "$BASE/products/western-2-b.jpg" 900 1200

dl "photo-1602293589930-45aad59ba3ab" "$BASE/products/jeans-1-a.jpg" 900 1200
dl "photo-1637069585336-827b298fe84a" "$BASE/products/jeans-1-b.jpg" 900 1200
dl "photo-1714729382668-7bc3bb261662" "$BASE/products/jeans-2-a.jpg" 900 1200
dl "photo-1542272604-787c3835535d" "$BASE/products/jeans-2-b.jpg" 900 1200

dl "photo-1721103418312-b0057a8c31c2" "$BASE/products/jewelry-1-a.jpg" 900 1200
dl "photo-1600862754152-80a263dd564f" "$BASE/products/jewelry-1-b.jpg" 900 1200
dl "photo-1727947074642-0bd47ef70b58" "$BASE/products/jewelry-2-a.jpg" 900 1200
dl "photo-1721103418939-5112f0ccfac8" "$BASE/products/jewelry-2-b.jpg" 900 1200

dl "photo-1751522925876-79bfeae6fbfb" "$BASE/products/bag-1-a.jpg" 900 1200
dl "photo-1691480150204-66dd1eb77391" "$BASE/products/bag-1-b.jpg" 900 1200
dl "photo-1602532360508-595f449c7c55" "$BASE/products/bag-2-a.jpg" 900 1200
dl "photo-1691480288782-142b953cf664" "$BASE/products/bag-2-b.jpg" 900 1200

dl "photo-1590099033615-be195f8d575c" "$BASE/products/footwear-1-a.jpg" 900 1200
dl "photo-1553545985-1e0d8781d5db" "$BASE/products/footwear-1-b.jpg" 900 1200
dl "photo-1543163521-1bf539c55dd2" "$BASE/products/footwear-2-a.jpg" 900 1200
dl "photo-1518049362265-d5b2a6467637" "$BASE/products/footwear-2-b.jpg" 900 1200

dl "photo-1772949399823-dcd1678fcce7" "$BASE/products/watch-1-a.jpg" 900 1200
dl "photo-1773414753637-2738750cfbb6" "$BASE/products/watch-1-b.jpg" 900 1200
dl "photo-1769240186303-d7fb5cf4a8be" "$BASE/products/watch-2-a.jpg" 900 1200
dl "photo-1590736969955-71cc94801759" "$BASE/products/watch-2-b.jpg" 900 1200

dl "photo-1744177762258-c98418b7a4eb" "$BASE/products/hair-1-a.jpg" 900 1200
dl "photo-1635423759716-53ccaa71b3fa" "$BASE/products/hair-1-b.jpg" 900 1200
dl "photo-1774301844178-c9ce96b76d92" "$BASE/products/hair-2-a.jpg" 900 1200
dl "photo-1613405091285-2c3ece70ff2e" "$BASE/products/hair-2-b.jpg" 900 1200

# ---- Category tiles (800x1000) ----
dl "photo-1741847639057-b51a25d42892" "$BASE/categories/kurtis.jpg" 800 1000
dl "photo-1602303894456-398ce544d90b" "$BASE/categories/dresses.jpg" 800 1000
dl "photo-1761117228880-df2425bd70da" "$BASE/categories/tops.jpg" 800 1000
dl "photo-1654764746225-e63f5e90facd" "$BASE/categories/sarees.jpg" 800 1000
dl "photo-1571908599407-cdb918ed83bf" "$BASE/categories/ethnic-wear.jpg" 800 1000
dl "photo-1608234808654-2a8875faa7fd" "$BASE/categories/western-wear.jpg" 800 1000
dl "photo-1602293589930-45aad59ba3ab" "$BASE/categories/bottoms-jeans.jpg" 800 1000
dl "photo-1721103418312-b0057a8c31c2" "$BASE/categories/jewelry.jpg" 800 1000
dl "photo-1751522925876-79bfeae6fbfb" "$BASE/categories/bags.jpg" 800 1000
dl "photo-1590099033615-be195f8d575c" "$BASE/categories/footwear.jpg" 800 1000
dl "photo-1772949399823-dcd1678fcce7" "$BASE/categories/watches.jpg" 800 1000
dl "photo-1744177762258-c98418b7a4eb" "$BASE/categories/hair-accessories.jpg" 800 1000
dl "photo-1654764746225-e63f5e90facd" "$BASE/categories/clothing.jpg" 1200 800
dl "photo-1606760227091-3dd870d97f1d" "$BASE/categories/accessories.jpg" 1200 800

# ---- Hero banners (1920x1080) ----
dl "photo-1583878448938-0de973eec3b9" "$BASE/hero/festive.jpg" 1920 1080
dl "photo-1483985988355-763728e1935b" "$BASE/hero/sale.jpg" 1920 1080
dl "photo-1606760227091-3dd870d97f1d" "$BASE/hero/accessories.jpg" 1920 1080

echo "All downloads complete."
