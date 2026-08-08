# Đại Tín 111 infrastructure

This folder contains the local MySQL database setup and migrations.

## Start MySQL

```bash
cp infrastructure/.env.example infrastructure/.env
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml up -d
```

The database is available on `localhost:3306` by default. The migration files are mounted into MySQL's initialization directory and run automatically the first time the volume is created.

## Connect to MySQL

```bash
docker compose --env-file infrastructure/.env -f infrastructure/docker-compose.yml exec mysql mysql -u root -p dai_tin
```

Use the root password from `infrastructure/.env` when prompted.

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

## Move existing product images to local hosting storage

The current catalog seed uses remote image URLs. After MySQL is running, this
script downloads those images into `public/uploads/products/` and updates each
`products.image_url` value to `/uploads/products/<filename>`:

Install the Node.js database driver once:

```bash
npm install mysql2
```

Then run:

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
