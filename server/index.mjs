import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import multer from "multer";
import mysql from "mysql2/promise";
import pg from "pg";

const currentFile = fileURLToPath(import.meta.url);
const projectRoot = path.dirname(path.dirname(currentFile));
const distDirectory = path.join(projectRoot, "dist");
const publicDirectory = path.join(projectRoot, "public");
const uploadDirectory =
  process.env.UPLOAD_DIRECTORY ||
  path.join(publicDirectory, "uploads", "products");
const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);

const databaseClient = (process.env.DB_CLIENT || "mysql").toLowerCase();
if (!["postgres", "mysql"].includes(databaseClient)) {
  throw new Error('DB_CLIENT must be either "postgres" or "mysql".');
}

const mysqlPool = mysql.createPool({
  host: process.env.MYSQL_HOST || "127.0.0.1",
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || "dai_tin_app",
  password: process.env.MYSQL_PASSWORD || "dai_tin_app_password",
  database: process.env.MYSQL_DATABASE || "dai_tin",
  charset: "utf8mb4",
  waitForConnections: true,
  connectionLimit: 10,
  decimalNumbers: true,
});

function postgresPlaceholderQuery(sql, values = []) {
  let index = 0;
  const parameters = [];
  const text = sql.replace(/\?/g, () => {
    const value = values[index++];
    if (Array.isArray(value)) {
      if (!value.length) return "NULL";
      return value
        .map((item) => {
          parameters.push(item);
          return `$${parameters.length}`;
        })
        .join(", ");
    }
    parameters.push(value);
    return `$${parameters.length}`;
  });
  return { text, values: parameters };
}

function createPostgresConnection(client) {
  async function run(sql, values = []) {
    const isInsert = /^\s*INSERT\b/i.test(sql);
    const needsId = isInsert && /\b(?:orders|user_questions)\b/i.test(sql);
    const statement = needsId ? `${sql.trim()} RETURNING id` : sql;
    const result = await client.query(
      postgresPlaceholderQuery(statement, values),
    );
    if (/^\s*SELECT\b/i.test(statement)) return [result.rows];
    return [{ affectedRows: result.rowCount, insertId: result.rows[0]?.id }];
  }

  return {
    query: run,
    execute: run,
    beginTransaction: () => client.query("BEGIN"),
    commit: () => client.query("COMMIT"),
    // rollback: () => client.query(".ROLLBACK"),
    release: () => client.release(),
  };
}

const postgresPool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  host: process.env.POSTGRES_HOST || "127.0.0.1",
  port: Number(process.env.POSTGRES_PORT || 5432),
  user: process.env.POSTGRES_USER || "dai_tin_app",
  password: process.env.POSTGRES_PASSWORD || "dai_tin_app_password",
  database: process.env.POSTGRES_DATABASE || "dai_tin",
  max: 10,
});

const pool =
  databaseClient === "mysql"
    ? mysqlPool
    : {
        ...createPostgresConnection(postgresPool),
        async getConnection() {
          return createPostgresConnection(await postgresPool.connect());
        },
      };

const orderStatusToDatabase = {
  Mới: "new",
  "Đang xử lý": "processing",
  "Đang giao": "shipping",
  "Hoàn tất": "completed",
  "Đã hủy": "cancelled",
};
const orderStatusFromDatabase = Object.fromEntries(
  Object.entries(orderStatusToDatabase).map(([label, value]) => [value, label]),
);
const paymentStatusToDatabase = {
  "Chưa thanh toán": "unpaid",
  "Đã thanh toán": "paid",
};
const questionStatusToDatabase = {
  "Chưa trả lời": "unanswered",
  "Đã trả lời": "answered",
};
const questionStatusFromDatabase = Object.fromEntries(
  Object.entries(questionStatusToDatabase).map(([label, value]) => [
    value,
    label,
  ]),
);
const questionSubjectLabels = {
  order: "Hỏi về đơn hàng",
  product: "Câu hỏi về sản phẩm",
  wholesale: "Bán sỉ / đại lý",
  "ban-si-dai-ly": "Bán sỉ / đại lý",
  other: "Khác",
};

function localizeQuestionSubject(value) {
  const subject = String(value || "").trim();
  return questionSubjectLabels[subject.toLowerCase()] || subject;
}

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function asyncRoute(handler) {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

function slugify(value) {
  return (
    value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `danh-muc-${Date.now()}`
  );
}

function parseDetails(value) {
  if (Array.isArray(value)) return value;
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mapProduct(row) {
  const storedImages = parseDetails(row.image_urls)
    .map((image) => String(image).trim())
    .filter(Boolean);
  const images = storedImages.length > 0 ? storedImages : [row.image_url];

  return {
    id: row.id,
    displayOrder: Number(row.display_order),
    name: row.name,
    subtitle: row.subtitle,
    price: Number(row.price),
    originalPrice:
      row.original_price == null ? undefined : Number(row.original_price),
    category: row.category_name,
    weight: row.weight,
    image: images[0],
    images,
    badge: row.badge || undefined,
    rating: Number(row.rating),
    description: row.description,
    details: parseDetails(row.details),
    isFeatured: Boolean(row.is_featured),
  };
}

function mapQuestion(row) {
  return {
    id: String(row.id),
    name: row.name,
    email: row.email || "",
    phone: row.phone || "",
    subject: localizeQuestionSubject(row.subject),
    message: row.message,
    status: questionStatusFromDatabase[row.status] || "Chưa trả lời",
    adminReply: row.admin_reply || "",
    createdAt: new Date(row.created_at).toISOString(),
  };
}

fs.mkdirSync(uploadDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (_request, _file, callback) => callback(null, uploadDirectory),
  filename: (_request, file, callback) => {
    const extension = file.mimetype === "image/png" ? "png" : "jpg";
    callback(null, `${crypto.randomBytes(16).toString("hex")}.${extension}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_request, file, callback) => {
    if (["image/jpeg", "image/png"].includes(file.mimetype)) {
      callback(null, true);
      return;
    }
    callback(new Error("Chỉ chấp nhận ảnh JPG hoặc PNG."));
  },
});

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

const productSelect = `
  SELECT p.*, c.name AS category_name
  FROM products p
  JOIN categories c ON c.id = p.category_id
  WHERE p.is_active = TRUE
`;

async function getProductById(id) {
  const [rows] = await pool.execute(`${productSelect} AND p.id = ? LIMIT 1`, [
    id,
  ]);
  return rows[0] ? mapProduct(rows[0]) : null;
}

async function resolveCategoryId(name, connection = pool) {
  const [rows] = await connection.execute(
    "SELECT id FROM categories WHERE name = ? AND is_active = TRUE LIMIT 1",
    [name],
  );
  if (!rows[0]) throw httpError(400, "Danh mục không tồn tại.");
  return rows[0].id;
}

function validateProduct(body) {
  const fallbackImage = String(body.image || "").trim();
  const requestedImages = Array.isArray(body.images)
    ? body.images.map((image) => String(image).trim()).filter(Boolean)
    : [];
  const images = [...new Set(requestedImages.length ? requestedImages : [fallbackImage])];
  const product = {
    id: String(body.id || "").trim(),
    displayOrder: Math.max(1, Math.trunc(Number(body.displayOrder) || 1)),
    name: String(body.name || "").trim(),
    subtitle: String(body.subtitle || "").trim(),
    price: Number(body.price),
    originalPrice:
      body.originalPrice == null || body.originalPrice === ""
        ? null
        : Number(body.originalPrice),
    category: String(body.category || "").trim(),
    weight: String(body.weight || "").trim(),
    image: images[0] || "",
    images,
    badge: String(body.badge || "").trim() || null,
    rating: Math.max(0, Math.min(5, Number(body.rating) || 0)),
    description: String(body.description || "").trim(),
    details: Array.isArray(body.details)
      ? body.details.map((item) => String(item).trim()).filter(Boolean)
      : [],
    isFeatured: Boolean(body.isFeatured),
  };

  if (!product.id || product.id.length > 100) {
    throw httpError(400, "Mã sản phẩm không hợp lệ.");
  }
  if (!product.name || !product.category || !product.weight || !product.image) {
    throw httpError(400, "Vui lòng nhập đủ thông tin bắt buộc của sản phẩm.");
  }
  if (!Number.isFinite(product.price) || product.price < 0) {
    throw httpError(400, "Giá sản phẩm không hợp lệ.");
  }
  return product;
}

app.get(
  "/api/products",
  asyncRoute(async (_request, response) => {
    const [rows] = await pool.query(
      `${productSelect} ORDER BY p.display_order ASC, p.created_at DESC, p.id ASC`,
    );
    response.json(rows.map(mapProduct));
  }),
);

app.post(
  "/api/products",
  asyncRoute(async (request, response) => {
    const product = validateProduct(request.body);
    const categoryId = await resolveCategoryId(product.category);
    await pool.execute(
      `INSERT INTO products (
        id, category_id, display_order, name, subtitle, price, original_price, weight,
        image_url, image_urls, badge, rating, description, details, is_featured, is_active
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, TRUE)`,
      [
        product.id,
        categoryId,
        product.displayOrder,
        product.name,
        product.subtitle,
        product.price,
        product.originalPrice,
        product.weight,
        product.image,
        JSON.stringify(product.images),
        product.badge,
        product.rating,
        product.description,
        JSON.stringify(product.details),
        product.isFeatured,
      ],
    );
    response.status(201).json(await getProductById(product.id));
  }),
);

app.put(
  "/api/products/:id",
  asyncRoute(async (request, response) => {
    const product = validateProduct({ ...request.body, id: request.params.id });
    const categoryId = await resolveCategoryId(product.category);
    const [result] = await pool.execute(
      `UPDATE products SET
        category_id = ?, display_order = ?, name = ?, subtitle = ?, price = ?, original_price = ?,
        weight = ?, image_url = ?, image_urls = ?, badge = ?, rating = ?, description = ?,
        details = ?, is_featured = ?, is_active = TRUE
      WHERE id = ?`,
      [
        categoryId,
        product.displayOrder,
        product.name,
        product.subtitle,
        product.price,
        product.originalPrice,
        product.weight,
        product.image,
        JSON.stringify(product.images),
        product.badge,
        product.rating,
        product.description,
        JSON.stringify(product.details),
        product.isFeatured,
        product.id,
      ],
    );
    if (!result.affectedRows) throw httpError(404, "Không tìm thấy sản phẩm.");
    response.json(await getProductById(product.id));
  }),
);

app.delete(
  "/api/products/:id",
  asyncRoute(async (request, response) => {
    const [result] = await pool.execute(
      "UPDATE products SET is_active = FALSE WHERE id = ? AND is_active = TRUE",
      [request.params.id],
    );
    if (!result.affectedRows) throw httpError(404, "Không tìm thấy sản phẩm.");
    response.json({ success: true });
  }),
);

app.get(
  "/api/categories",
  asyncRoute(async (_request, response) => {
    const [rows] = await pool.query(
      "SELECT name FROM categories WHERE is_active = TRUE ORDER BY display_order, name",
    );
    response.json(rows.map((row) => row.name));
  }),
);

app.post(
  "/api/categories",
  asyncRoute(async (request, response) => {
    const name = String(request.body.name || "").trim();
    if (!name) throw httpError(400, "Tên danh mục không được để trống.");
    try {
      await pool.execute(
        `INSERT INTO categories (slug, name, display_order)
         VALUES (?, ?, (SELECT next_order FROM (SELECT COALESCE(MAX(display_order), 0) + 1 AS next_order FROM categories) AS value))`,
        [slugify(name), name],
      );
    } catch (error) {
      if (error.code === "ER_DUP_ENTRY" || error.code === "23505") {
        throw httpError(409, "Danh mục này đã tồn tại.");
      }
      throw error;
    }
    response.status(201).json({ name });
  }),
);

async function getOrders() {
  const [orderRows] = await pool.query(
    `SELECT * FROM orders ORDER BY created_at DESC, id DESC`,
  );
  if (!orderRows.length) return [];

  const orderIds = orderRows.map((row) => row.id);
  const [itemRows] = await pool.query(
    `SELECT * FROM order_items WHERE order_id IN (?) ORDER BY id`,
    [orderIds],
  );
  const itemsByOrder = new Map();
  for (const row of itemRows) {
    const key = String(row.order_id);
    const items = itemsByOrder.get(key) || [];
    items.push({
      productId: row.product_id || "",
      productName: row.product_name,
      quantity: Number(row.quantity),
      unitPrice: Number(row.unit_price),
    });
    itemsByOrder.set(key, items);
  }

  return orderRows.map((row) => {
    const items = itemsByOrder.get(String(row.id)) || [];
    return {
      id: String(row.id),
      orderNumber: row.order_number,
      customerName: row.customer_name,
      email: row.customer_email || "",
      phone: row.customer_phone,
      address: row.shipping_address,
      productSummary: items
        .map((item) => `${item.productName} × ${item.quantity}`)
        .join(", "),
      items,
      subtotal: Number(row.subtotal),
      shipping: Number(row.shipping_fee),
      total: Number(row.total),
      status: orderStatusFromDatabase[row.status] || "Mới",
      paymentStatus:
        row.payment_status === "paid" ? "Đã thanh toán" : "Chưa thanh toán",
      createdAt: new Date(row.created_at).toISOString(),
    };
  });
}

async function getOrderById(id) {
  const orders = await getOrders();
  return orders.find((order) => order.id === String(id)) || null;
}

app.get(
  "/api/orders",
  asyncRoute(async (_request, response) => {
    response.json(await getOrders());
  }),
);

app.post(
  "/api/orders",
  asyncRoute(async (request, response) => {
    const customerName = String(request.body.customerName || "").trim();
    const phone = String(request.body.phone || "").trim();
    const address = String(request.body.address || "").trim();
    const requestedItems = Array.isArray(request.body.items)
      ? request.body.items
      : [];
    if (!customerName || !phone || !address || !requestedItems.length) {
      throw httpError(400, "Vui lòng nhập đủ thông tin nhận hàng và sản phẩm.");
    }

    const quantities = new Map();
    for (const item of requestedItems) {
      const productId = String(item.productId || "").trim();
      const quantity = Number(item.quantity);
      if (!productId || !Number.isInteger(quantity) || quantity <= 0) {
        throw httpError(400, "Số lượng sản phẩm không hợp lệ.");
      }
      quantities.set(productId, (quantities.get(productId) || 0) + quantity);
    }

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const productIds = [...quantities.keys()];
      const [productRows] = await connection.query(
        "SELECT id, name, weight, price FROM products WHERE id IN (?) AND is_active = TRUE FOR UPDATE",
        [productIds],
      );
      if (productRows.length !== productIds.length) {
        throw httpError(
          409,
          "Có sản phẩm không còn bán. Vui lòng tải lại giỏ hàng.",
        );
      }

      const items = productRows.map((product) => ({
        productId: product.id,
        productName: product.name,
        productWeight: product.weight,
        unitPrice: Number(product.price),
        quantity: quantities.get(product.id),
      }));
      const subtotal = items.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0,
      );
      const shipping = 0;
      const total = subtotal;
      const orderNumber = `DT-${Date.now().toString().slice(-8)}-${crypto
        .randomBytes(2)
        .toString("hex")
        .toUpperCase()}`;

      const [orderResult] = await connection.execute(
        `INSERT INTO orders (
          order_number, customer_name, customer_phone, shipping_address,
          status, payment_status, subtotal, shipping_fee, total
        ) VALUES (?, ?, ?, ?, 'new', 'unpaid', ?, ?, ?)`,
        [orderNumber, customerName, phone, address, subtotal, shipping, total],
      );
      for (const item of items) {
        await connection.execute(
          `INSERT INTO order_items (
            order_id, product_id, product_name, product_weight,
            unit_price, quantity, line_total
          ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            orderResult.insertId,
            item.productId,
            item.productName,
            item.productWeight,
            item.unitPrice,
            item.quantity,
            item.unitPrice * item.quantity,
          ],
        );
      }
      await connection.commit();
      response.status(201).json(await getOrderById(orderResult.insertId));
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }),
);

app.patch(
  "/api/orders/:id",
  asyncRoute(async (request, response) => {
    const updates = [];
    const values = [];
    if (request.body.status !== undefined) {
      const status = orderStatusToDatabase[request.body.status];
      if (!status) throw httpError(400, "Trạng thái đơn hàng không hợp lệ.");
      updates.push("status = ?");
      values.push(status);
      if (status === "completed" && request.body.paymentStatus === undefined) {
        updates.push("payment_status = 'paid'");
      }
    }
    if (request.body.paymentStatus !== undefined) {
      const paymentStatus = paymentStatusToDatabase[request.body.paymentStatus];
      if (!paymentStatus)
        throw httpError(400, "Trạng thái thanh toán không hợp lệ.");
      updates.push("payment_status = ?");
      values.push(paymentStatus);
    }
    if (!updates.length) throw httpError(400, "Không có dữ liệu cần cập nhật.");
    values.push(request.params.id);
    const [result] = await pool.execute(
      `UPDATE orders SET ${updates.join(", ")} WHERE id = ?`,
      values,
    );
    if (!result.affectedRows) throw httpError(404, "Không tìm thấy đơn hàng.");
    response.json(await getOrderById(request.params.id));
  }),
);

app.get(
  "/api/questions",
  asyncRoute(async (_request, response) => {
    const [rows] = await pool.query(
      "SELECT * FROM user_questions ORDER BY created_at DESC, id DESC",
    );
    response.json(rows.map(mapQuestion));
  }),
);

app.post(
  "/api/questions",
  asyncRoute(async (request, response) => {
    const name = String(request.body.name || "").trim();
    const email = String(request.body.email || "").trim() || null;
    const phone = String(request.body.phone || "").trim() || null;
    const subject = localizeQuestionSubject(request.body.subject) || null;
    const message = String(request.body.message || "").trim();
    if (!name || !message)
      throw httpError(400, "Vui lòng nhập tên và lời nhắn.");
    const [result] = await pool.execute(
      `INSERT INTO user_questions (name, email, phone, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [name, email, phone, subject, message],
    );
    const [rows] = await pool.execute(
      "SELECT * FROM user_questions WHERE id = ?",
      [result.insertId],
    );
    response.status(201).json(mapQuestion(rows[0]));
  }),
);

app.put(
  "/api/questions/:id",
  asyncRoute(async (request, response) => {
    const name = String(request.body.name || "").trim();
    const message = String(request.body.message || "").trim();
    const status = questionStatusToDatabase[request.body.status];
    if (!name || !message || !status) {
      throw httpError(400, "Thông tin câu hỏi không hợp lệ.");
    }
    const adminReply = String(request.body.adminReply || "").trim() || null;
    const [result] = await pool.execute(
      `UPDATE user_questions SET
        name = ?, email = ?, phone = ?, subject = ?, message = ?, status = ?,
        admin_reply = ?, replied_at = CASE WHEN ? IS NULL THEN NULL ELSE CURRENT_TIMESTAMP END
       WHERE id = ?`,
      [
        name,
        String(request.body.email || "").trim() || null,
        String(request.body.phone || "").trim() || null,
        localizeQuestionSubject(request.body.subject) || null,
        message,
        status,
        adminReply,
        adminReply,
        request.params.id,
      ],
    );
    if (!result.affectedRows) throw httpError(404, "Không tìm thấy câu hỏi.");
    const [rows] = await pool.execute(
      "SELECT * FROM user_questions WHERE id = ?",
      [request.params.id],
    );
    response.json(mapQuestion(rows[0]));
  }),
);

app.delete(
  "/api/questions/:id",
  asyncRoute(async (request, response) => {
    const [result] = await pool.execute(
      "DELETE FROM user_questions WHERE id = ?",
      [request.params.id],
    );
    if (!result.affectedRows) throw httpError(404, "Không tìm thấy câu hỏi.");
    response.json({ success: true });
  }),
);

app.get(
  "/api/health",
  asyncRoute(async (_request, response) => {
    await pool.query("SELECT 1");
    response.json({
      status: "ok",
      database: databaseClient,
      connection: "connected",
    });
  }),
);

app.post("/api/upload", upload.single("image"), (request, response) => {
  if (!request.file) {
    response.status(400).json({ error: "Chưa có ảnh nào được tải lên." });
    return;
  }

  response.json({
    url: `/uploads/products/${request.file.filename}`,
    filename: request.file.filename,
  });
});

app.use("/uploads", express.static(path.join(publicDirectory, "uploads")));
app.use(express.static(distDirectory));

app.use((request, response, next) => {
  if (request.method === "GET" && !request.path.startsWith("/api/")) {
    response.sendFile(path.join(distDirectory, "index.html"));
    return;
  }
  next();
});

app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
    response
      .status(413)
      .json({ error: "Ảnh phải có dung lượng không quá 5MB." });
    return;
  }
  if (error.code === "ER_DUP_ENTRY") {
    response.status(409).json({ error: "Dữ liệu này đã tồn tại." });
    return;
  }
  const status = Number(error.status) || 500;
  if (status >= 500) console.error(error);
  response.status(status).json({
    error:
      status >= 500
        ? "Không thể kết nối hoặc cập nhật cơ sở dữ liệu."
        : error.message,
  });
});

app.listen(port, () => {
  console.log(`Dai Tin server listening on http://localhost:${port}`);
});
