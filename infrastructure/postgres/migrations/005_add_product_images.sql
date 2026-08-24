BEGIN;

ALTER TABLE products
  ADD COLUMN image_urls TEXT;

UPDATE products
SET image_urls = json_build_array(image_url)::TEXT;

ALTER TABLE products
  ALTER COLUMN image_urls SET NOT NULL;

COMMIT;
