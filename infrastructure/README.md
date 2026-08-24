# Đại Tín 111 infrastructure

This folder contains the database setup and migrations. MySQL is the default application database; PostgreSQL 13 is available when needed.

## Start MySQL

```bash
cp infrastructure/.env.example infrastructure/.env
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml up -d
```

The database is available on `localhost:3306` by default. The MySQL migration files are mounted into its initialization directory and run automatically the first time the volume is created.

The Node server reads the same `infrastructure/.env` file and exposes the MySQL-backed API on `http://localhost:3000` by default.

## Connect to MySQL

```bash
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml exec mysql mysql -u dai_tin_app -p dai_tin
```

Use the MySQL credentials from `infrastructure/.env` when prompted.

## Older PostgreSQL / phpPgAdmin

The PostgreSQL 13 migrations use simple types (`SERIAL`, `INTEGER`, `TEXT`,
and `TIMESTAMP`) and avoid `VARCHAR`, `BIGINT`, `IDENTITY`, `JSONB`, and
upsert syntax. They can be imported through phpPgAdmin into an empty database
in this order:

1. `postgres/migrations/001_initial_schema.sql`
2. `postgres/migrations/002_seed_catalog.sql`
3. `postgres/migrations/003_update_default_categories.sql`
4. `postgres/migrations/004_add_product_display_order.sql`
5. `postgres/migrations/005_add_product_images.sql`

Run the catalog seed only once: it inserts the initial categories and products
and will conflict with an already-seeded catalog if run again.

## Optional PostgreSQL connection

Set `DB_CLIENT=postgres` and start the optional PostgreSQL service with:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml --profile postgres up -d
```

The API chooses MySQL unless `DB_CLIENT=postgres` is explicitly set. You can also use `DATABASE_URL` for a PostgreSQL connection string.

## Reset the local database

This removes the local Docker volume and reruns every migration. Do not use it if the volume contains data you need.

```bash
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml down -v
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml up -d
```

The schema is designed for the storefront and admin area:

- `users` stores customers and admin accounts. Store password hashes only; never store the provided password as plain text.
- `categories`, `products`, and `product_reviews` store the catalog and reviews.
- `carts` and `cart_items` store persistent carts.
- `orders` and `order_items` store checkout history with product-name and price snapshots.
- `user_questions` stores feedback/contact messages and admin replies.

The storefront draft cart remains in browser `localStorage` so a customer can
reload the page without losing unsubmitted items. Products, categories,
submitted orders, order items, and user questions are stored in MySQL.

## Run the application

For production-style local use:

```bash
npm run build
npm start
```

For frontend development, keep the Vite server running and start the API in a
second terminal:

```bash
npm run server:dev
```

Vite proxies `/api` and `/uploads` to the Node server. You can verify the
database connection at `/api/health`.

Admin order and question screens refresh from PostgreSQL automatically, so new
customer submissions appear without sharing the same browser or device.

## Move existing product images to local hosting storage

The current catalog seed uses remote image URLs. The existing image-migration
script is for the optional MySQL database; it downloads those images into `public/uploads/products/` and updates each
`products.image_url` value to `/uploads/products/<filename>`:

```bash
node infrastructure/scripts/migrate-product-images.mjs --dry-run
node infrastructure/scripts/migrate-product-images.mjs
```

The script skips images that already use `/uploads/products/`, supports JPG and
PNG, and reads the `MYSQL_*` connection variables from the environment. Set
`UPLOAD_DIRECTORY` when the hosting server uses a different public uploads path.
It does not delete the original remote images.

## Run the Node upload server

Build the frontend and start the Node server. It serves the app, `/admin-page`,
and the image upload endpoint at `/api/upload`:

```bash
npm run build
npm start
```

Uploaded images are saved to `public/uploads/products/` by default. Set
`UPLOAD_DIRECTORY` if your hosting provider uses a different writable folder.

## Existing MySQL volumes (legacy)

Docker only executes `/docker-entrypoint-initdb.d` when it creates a new data
volume. If a migration is added later, apply that migration manually or recreate
the volume after backing up important data. Apply the category update to an
existing local volume with:

```bash
docker compose --env-file infrastructure/.env \
  -f infrastructure/docker-compose.yml exec -T mysql \
  sh -lc 'mysql --default-character-set=utf8mb4 -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" < /docker-entrypoint-initdb.d/005_update_default_categories.sql'
```

Then add the editable product display order:

```bash
docker compose --env-file infrastructure/.env \
  -f infrastructure/docker-compose.yml exec -T mysql \
  sh -lc 'mysql --default-character-set=utf8mb4 -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" < /docker-entrypoint-initdb.d/006_add_product_display_order.sql'
```

Finally, add support for multiple product images:

```bash
docker compose --env-file infrastructure/.env \
  -f infrastructure/docker-compose.yml exec -T mysql \
  sh -lc 'mysql --default-character-set=utf8mb4 -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" < /docker-entrypoint-initdb.d/007_add_product_images.sql'
```
