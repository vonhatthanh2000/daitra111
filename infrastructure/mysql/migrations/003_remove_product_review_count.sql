USE dai_tin;

-- Product ratings remain available through products.rating. Individual reviews
-- are stored in product_reviews, so the old aggregate review_count field is no
-- longer part of the product record.
SET @drop_review_count = IF(
  EXISTS(
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = DATABASE()
      AND table_name = 'products'
      AND column_name = 'review_count'
  ),
  'ALTER TABLE products DROP COLUMN review_count',
  'SELECT 1'
);

PREPARE drop_review_count_statement FROM @drop_review_count;
EXECUTE drop_review_count_statement;
DEALLOCATE PREPARE drop_review_count_statement;
