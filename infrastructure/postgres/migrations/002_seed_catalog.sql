INSERT INTO categories (slug, name, display_order) VALUES
  ('bot-matcha', 'Bột Matcha', 1),
  ('tra-la', 'Trà lá', 2),
  ('tra-phoi', 'Trà phối', 3);

INSERT INTO products (
  id, category_id, name, subtitle, price, original_price, weight, image_url,
  badge, rating, description, details, is_featured
) VALUES
  (
    'ceremonial-matcha-30g', (SELECT id FROM categories WHERE slug = 'bot-matcha'),
    'Matcha hạng nghi lễ', 'Vụ đầu mùa, Uji, Nhật Bản', 700000, 850000, '30g',
    'https://images.unsplash.com/photo-1565117661210-fd54898de423?w=600&h=600&fit=crop&auto=format&q=80',
    'Bán chạy nhất', 4.9,
    'Matcha hạng nghi lễ tinh tuyển, xay đá từ lá tencha vụ đầu mùa. Sắc xanh ngọc rực rỡ, vị ngọt tự nhiên giàu umami và kết cấu mượt mà. Ngon nhất khi đánh với nước 70°C.',
    '["Xuất xứ: Uji, Kyoto, Nhật Bản", "Phân hạng: Nghi lễ", "Vụ thu hoạch: Mùa xuân 2024", "Caffeine: ~70mg mỗi phần", "Phù hợp: Pha truyền thống, latte"]',
    TRUE
  ),
  (
    'gyokuro-50g', (SELECT id FROM categories WHERE slug = 'tra-la'),
    'Gyokuro che bóng', 'Trà lá “sương ngọc”', 900000, NULL, '50g',
    'https://images.unsplash.com/photo-1614740109275-69b54cd90983?w=600&h=600&fit=crop&auto=format&q=80',
    'Cao cấp', 4.8,
    'Gyokuro được che bóng ba tuần trước khi thu hoạch, giúp cô đọng axit amin tạo nên vị ngọt đậm đà, khoáng đạt. Mỗi lá trà hình kim bung nở, cho nước trà xanh sâu đầy đặn.',
    '["Xuất xứ: Yame, Fukuoka, Nhật Bản", "Thời gian che bóng: 21 ngày", "Vụ thu hoạch: Mùa xuân 2024", "Nhiệt độ pha: 50–60°C", "Thời gian hãm: 90 giây"]',
    TRUE
  ),
  (
    'earl-grey-lavender', (SELECT id FROM categories WHERE slug = 'tra-phoi'),
    'Earl Grey Lavender', 'Bergamot, oải hương và trà đen', 320000, NULL, '80g',
    'https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=600&h=600&fit=crop&auto=format&q=80',
    'Thơm dịu', 4.7,
    'Trà đen đậm đà quyện cùng hương bergamot thanh lịch và oải hương dịu nhẹ, phù hợp cho buổi chiều thư thái.',
    '["Nền trà: Trà đen", "Hương vị: Bergamot, oải hương", "Nhiệt độ pha: 95°C", "Thời gian hãm: 3–4 phút"]',
    TRUE
  );
