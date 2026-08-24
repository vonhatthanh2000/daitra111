USE dai_tin;

ALTER TABLE products
  ADD COLUMN image_urls JSON NULL AFTER image_url;

UPDATE products
SET image_urls = JSON_ARRAY(image_url);

ALTER TABLE products
  MODIFY COLUMN image_urls JSON NOT NULL;
