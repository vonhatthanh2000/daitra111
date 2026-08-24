BEGIN;

CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  author_id INTEGER REFERENCES users(id) ON UPDATE CASCADE ON DELETE SET NULL,
  slug TEXT UNIQUE,
  title TEXT NOT NULL DEFAULT '',
  excerpt TEXT NOT NULL,
  cover_image_url TEXT,
  content TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  published_at TIMESTAMP,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_articles_status_published
  ON articles (status, published_at);

COMMIT;
