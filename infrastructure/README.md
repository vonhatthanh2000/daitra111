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
