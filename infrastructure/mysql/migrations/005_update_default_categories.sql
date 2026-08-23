USE dai_tin;

START TRANSACTION;

UPDATE categories
SET display_order = 100 + id
WHERE is_active = TRUE
  AND slug NOT IN (
    'tra-thai-nguyen',
    'set-qua-tang-hop-tra',
    'dong-tra-huong',
    'tra-oolong',
    'bot-matcha',
    'tra-la',
    'tra-phoi'
  );

INSERT INTO categories (slug, name, display_order, is_active)
VALUES
  ('tra-thai-nguyen', 'Trà Thái Nguyên', 1, TRUE),
  ('set-qua-tang-hop-tra', 'SET QUÀ TẶNG / HỘP TRÀ', 2, TRUE),
  ('dong-tra-huong', 'Dòng trà hương', 3, TRUE),
  ('tra-oolong', 'Trà Oolong', 4, TRUE)
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  display_order = VALUES(display_order),
  is_active = TRUE;

UPDATE products AS product
JOIN categories AS old_category ON old_category.id = product.category_id
JOIN categories AS new_category
  ON new_category.slug = CASE old_category.slug
    WHEN 'bot-matcha' THEN 'tra-thai-nguyen'
    WHEN 'tra-phoi' THEN 'dong-tra-huong'
    WHEN 'tra-la' THEN 'tra-oolong'
  END
SET product.category_id = new_category.id
WHERE old_category.slug IN ('bot-matcha', 'tra-phoi', 'tra-la');

UPDATE categories
SET is_active = FALSE
WHERE slug IN ('bot-matcha', 'tra-phoi', 'tra-la');

COMMIT;
