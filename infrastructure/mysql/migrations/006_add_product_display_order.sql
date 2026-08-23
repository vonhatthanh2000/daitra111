USE dai_tin;

ALTER TABLE products
  ADD COLUMN display_order INT NOT NULL DEFAULT 0 AFTER category_id;

UPDATE products AS product
JOIN (
  SELECT
    id,
    ROW_NUMBER() OVER (ORDER BY created_at DESC, id ASC) AS position
  FROM products
) AS ranked ON ranked.id = product.id
SET product.display_order = ranked.position;

CREATE INDEX idx_products_display_order
  ON products (display_order, created_at);
