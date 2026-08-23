BEGIN;

ALTER TABLE products
  ADD COLUMN display_order INTEGER NOT NULL DEFAULT 0;

WITH ranked AS (
  SELECT
    id,
    ROW_NUMBER() OVER (ORDER BY created_at DESC, id ASC) AS position
  FROM products
)
UPDATE products AS product
SET display_order = ranked.position
FROM ranked
WHERE ranked.id = product.id;

CREATE INDEX idx_products_display_order
  ON products (display_order, created_at);

COMMIT;
