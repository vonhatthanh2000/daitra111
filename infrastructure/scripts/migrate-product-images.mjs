import { mkdir, access, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import mysql from "mysql2/promise";

const dryRun = process.argv.includes("--dry-run");
const projectRoot = process.cwd();
const uploadDirectory =
  process.env.UPLOAD_DIRECTORY ||
  path.join(projectRoot, "public", "uploads", "products");

const dbConfig = {
  host: process.env.MYSQL_HOST || "127.0.0.1",
  port: Number(process.env.MYSQL_PORT || 3306),
  database: process.env.MYSQL_DATABASE || "dai_tin",
  user: process.env.MYSQL_USER || "dai_tin_app",
  password: process.env.MYSQL_PASSWORD || "admin111",
};

const imageExtension = (buffer) => {
  const isPng = buffer
    .subarray(0, 8)
    .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isJpeg = buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (isPng) return "png";
  if (isJpeg) return "jpg";
  return null;
};

const fileExists = async (filePath) => {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
};

const safeId = (id) =>
  id.replace(/[^a-zA-Z0-9_-]+/g, "-") || `image-${Date.now()}`;

if (!dryRun) {
  await mkdir(uploadDirectory, { recursive: true });
}

const connection = await mysql.createConnection(dbConfig);
let migrated = 0;
let skipped = 0;
let failed = 0;

try {
  const [products] = await connection.execute(`
    SELECT id, image_url
    FROM products
    WHERE image_url IS NOT NULL
      AND image_url <> ''
      AND image_url NOT LIKE '/uploads/products/%'
  `);

  for (const product of products) {
    const id = String(product.id);
    const sourceUrl = String(product.image_url);

    if (!/^https?:\/\//i.test(sourceUrl)) {
      console.log(`SKIP ${id}: unsupported image URL ${sourceUrl}`);
      skipped += 1;
      continue;
    }

    try {
      const response = await fetch(sourceUrl, {
        headers: { "user-agent": "DaiTin111 product image migration" },
        signal: AbortSignal.timeout(45_000),
      });

      if (!response.ok)
        throw new Error(`download returned HTTP ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      const extension = imageExtension(buffer);
      if (!extension) throw new Error("only JPG and PNG images are supported");

      const filename = `product-${safeId(id)}.${extension}`;
      const localPath = path.join(uploadDirectory, filename);
      const localUrl = `/uploads/products/${filename}`;

      if (dryRun) {
        console.log(`DRY RUN ${id}: ${sourceUrl} -> ${localUrl}`);
        migrated += 1;
        continue;
      }

      if (!(await fileExists(localPath))) {
        const temporaryPath = `${localPath}.tmp`;
        await writeFile(temporaryPath, buffer);
        await rename(temporaryPath, localPath);
      }

      await connection.execute(
        "UPDATE products SET image_url = ? WHERE id = ?",
        [localUrl, id],
      );
      console.log(`OK ${id}: ${localUrl}`);
      migrated += 1;
    } catch (error) {
      console.error(`FAIL ${id}: ${error.message}`);
      failed += 1;
    }
  }
} finally {
  await connection.end();
}

console.log(
  `Finished: ${migrated} migrated, ${skipped} skipped, ${failed} failed.`,
);
if (failed > 0) process.exitCode = 1;
