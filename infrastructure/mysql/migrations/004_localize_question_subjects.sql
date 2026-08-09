USE dai_tin;

-- Convert legacy technical values saved by the contact form into Vietnamese
-- labels so the admin interface never exposes internal subject codes.
UPDATE user_questions
SET subject = CASE LOWER(subject)
  WHEN 'order' THEN 'Hỏi về đơn hàng'
  WHEN 'product' THEN 'Câu hỏi về sản phẩm'
  WHEN 'wholesale' THEN 'Bán sỉ / đại lý'
  WHEN 'ban-si-dai-ly' THEN 'Bán sỉ / đại lý'
  WHEN 'other' THEN 'Khác'
  ELSE subject
END
WHERE LOWER(subject) IN (
  'order',
  'product',
  'wholesale',
  'ban-si-dai-ly',
  'other'
);
