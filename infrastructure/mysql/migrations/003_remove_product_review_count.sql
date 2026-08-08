USE dai_tin;

-- Product ratings remain available through products.rating. Individual reviews
-- are stored in product_reviews, so the old aggregate review_count field is no
-- longer part of the product record.
ALTER TABLE products DROP COLUMN review_count;
