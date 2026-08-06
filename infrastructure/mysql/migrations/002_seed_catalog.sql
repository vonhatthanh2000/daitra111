USE dai_tin;

INSERT INTO categories (slug, name, display_order)
VALUES
  ('bot-matcha', 'Bột Matcha', 1),
  ('tra-la', 'Trà lá', 2),
  ('tra-phoi', 'Trà phối', 3)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  display_order = VALUES(display_order);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'ceremonial-matcha-30g', c.id, 'Matcha hạng nghi lễ', 'Vụ đầu mùa, Uji, Nhật Bản',
  700000, 850000, '30g',
  'https://images.unsplash.com/photo-1565117661210-fd54898de423?w=600&h=600&fit=crop&auto=format&q=80',
  'Bán chạy nhất', 4.9, 214,
  'Matcha hạng nghi lễ tinh tuyển, xay đá từ lá tencha vụ đầu mùa. Sắc xanh ngọc rực rỡ, vị ngọt tự nhiên giàu umami và kết cấu mượt mà. Ngon nhất khi đánh với nước 70°C.',
  JSON_ARRAY('Xuất xứ: Uji, Kyoto, Nhật Bản', 'Phân hạng: Nghi lễ', 'Vụ thu hoạch: Mùa xuân 2024', 'Caffeine: ~70mg mỗi phần', 'Phù hợp: Pha truyền thống, latte'),
  TRUE
FROM categories c WHERE c.slug = 'bot-matcha'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'culinary-matcha-100g', c.id, 'Matcha làm bánh', 'Bột trà đa dụng hằng ngày',
  450000, NULL, '100g',
  'https://images.unsplash.com/photo-1566373049939-704ea187ef98?w=600&h=600&fit=crop&auto=format&q=80',
  'Giá tốt', 4.7, 389,
  'Matcha đậm vị, phù hợp làm bánh, sinh tố và latte lạnh. Màu xanh tươi giữ đẹp khi pha trộn. Được làm từ tencha thu hoạch muộn, với hương cỏ non dịu nhẹ.',
  JSON_ARRAY('Xuất xứ: Kagoshima, Nhật Bản', 'Phân hạng: Làm bánh', 'Vụ thu hoạch: Mùa hè 2024', 'Caffeine: ~60mg mỗi phần', 'Phù hợp: Làm bánh, sinh tố, latte'),
  TRUE
FROM categories c WHERE c.slug = 'bot-matcha'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'gyokuro-50g', c.id, 'Gyokuro che bóng', 'Trà lá “sương ngọc”',
  900000, NULL, '50g',
  'https://images.unsplash.com/photo-1614740109275-69b54cd90983?w=600&h=600&fit=crop&auto=format&q=80',
  'Cao cấp', 4.8, 97,
  'Gyokuro được che bóng ba tuần trước khi thu hoạch, giúp cô đọng axit amin tạo nên vị ngọt đậm đà, khoáng đạt. Mỗi lá trà hình kim bung nở, cho nước trà xanh sâu đầy đặn.',
  JSON_ARRAY('Xuất xứ: Yame, Fukuoka, Nhật Bản', 'Thời gian che bóng: 21 ngày', 'Vụ thu hoạch: Mùa xuân 2024', 'Nhiệt độ pha: 50–60°C', 'Thời gian hãm: 90 giây'),
  TRUE
FROM categories c WHERE c.slug = 'tra-la'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'sencha-80g', c.id, 'Sencha cao cấp', 'Trà lá hấp kiểu Nhật cổ điển',
  550000, NULL, '80g',
  'https://images.unsplash.com/photo-1611836579732-d4dd63dc5492?w=600&h=600&fit=crop&auto=format&q=80',
  NULL, 4.6, 156,
  'Tươi sáng, hương cỏ non với hậu vị sạch mát — Sencha được hấp sâu (fukamushi) để nước trà đầy hơn và ngọt hơn. Lựa chọn trà xanh hằng ngày cho người yêu sự tinh tế.',
  JSON_ARRAY('Xuất xứ: Shizuoka, Nhật Bản', 'Phong cách: Fukamushi (hấp sâu)', 'Vụ thu hoạch: Mùa xuân 2024', 'Nhiệt độ pha: 75°C', 'Thời gian hãm: 60–90 giây'),
  TRUE
FROM categories c WHERE c.slug = 'tra-la'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'genmaicha-80g', c.id, 'Trà Genmaicha', 'Sencha & gạo lứt rang',
  400000, NULL, '80g',
  'https://images.unsplash.com/photo-1784751722785-5682fa3df84e?w=600&h=600&fit=crop&auto=format&q=80',
  'Được yêu thích', 4.8, 203,
  'Sự kết hợp được yêu thích giữa gạo rang và trà xanh, vừa ấm áp vừa đánh thức tinh thần. Hương hạt bùi, ít caffeine — hoàn hảo cho buổi chiều. Thường được dùng cùng bữa ăn Nhật.',
  JSON_ARRAY('Xuất xứ: Shizuoka, Nhật Bản', 'Nền trà: Sencha cao cấp', 'Thành phần thêm: Gạo genmai rang', 'Caffeine: ~30mg mỗi phần', 'Nhiệt độ pha: 80°C'),
  FALSE
FROM categories c WHERE c.slug = 'tra-phoi'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'hojicha-70g', c.id, 'Hojicha rang', 'Trà xanh rang hương mộc mạc',
  350000, NULL, '70g',
  'https://images.unsplash.com/photo-1755685068178-4b57210ddcd4?w=600&h=600&fit=crop&auto=format&q=80',
  NULL, 4.7, 178,
  'Được rang ở nhiệt độ cao, Hojicha giảm phần lớn caffeine và có thêm hương rang, caramel đậm đà. Nước trà màu hổ phách, êm dịu, lý tưởng cho buổi tối hoặc ngày se lạnh.',
  JSON_ARRAY('Xuất xứ: Kyoto, Nhật Bản', 'Nền trà: Thân và lá Bancha', 'Chế biến: Rang nhiệt độ cao', 'Caffeine: ~10mg mỗi phần', 'Nhiệt độ pha: 90°C'),
  FALSE
FROM categories c WHERE c.slug = 'tra-phoi'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'jasmine-green-60g', c.id, 'Trà viên Ngọc Rồng hoa nhài', 'Trà xanh cuộn tay ướp hoa nhài',
  600000, NULL, '60g',
  'https://images.unsplash.com/photo-1624893464449-22a7e40de7c9?w=600&h=600&fit=crop&auto=format&q=80',
  NULL, 4.9, 132,
  'Những lá trà xanh non được cuộn tay thành viên nhỏ và ướp cùng hoa nhài tươi qua nhiều chu kỳ. Mỗi viên bung nở thành nước trà sáng trong, hương hoa và vị ngọt nhẹ.',
  JSON_ARRAY('Xuất xứ: Phúc Kiến, Trung Quốc', 'Ướp hương: 5 lần với hoa nhài tươi', 'Vụ thu hoạch: Mùa xuân 2024', 'Nhiệt độ pha: 80°C', 'Thời gian hãm: 2–3 phút'),
  FALSE
FROM categories c WHERE c.slug = 'tra-phoi'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, review_count, description, details, is_featured
)
SELECT
  'dragon-well-50g', c.id, 'Long Tỉnh (Dragon Well)', 'Trà lá dẹt sao chảo, Hàng Châu',
  800000, NULL, '50g',
  'https://images.unsplash.com/photo-1704079698754-5e621edb610b?w=600&h=600&fit=crop&auto=format&q=80',
  'Giới hạn', 4.8, 74,
  'Một trong những trà xanh danh tiếng nhất Trung Quốc: lá dẹt màu ngọc được sao chảo, tạo nên vị hạt dẻ ngọt đặc trưng. Nước trà nhẹ nhưng phức hợp, hậu vị sạch và dài.',
  JSON_ARRAY('Xuất xứ: Tây Hồ, Hàng Châu, Trung Quốc', 'Phân hạng: Trước tiết Thanh Minh', 'Chế biến: Lá dẹt sao chảo', 'Vụ thu hoạch: Tháng 3 năm 2024', 'Nhiệt độ pha: 75°C'),
  FALSE
FROM categories c WHERE c.slug = 'tra-la'
ON DUPLICATE KEY UPDATE
  category_id = VALUES(category_id), name = VALUES(name), subtitle = VALUES(subtitle),
  price = VALUES(price), original_price = VALUES(original_price), weight = VALUES(weight),
  image_url = VALUES(image_url), badge = VALUES(badge), description = VALUES(description),
  details = VALUES(details), is_featured = VALUES(is_featured);
