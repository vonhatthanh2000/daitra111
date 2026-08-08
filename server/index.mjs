import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import multer from "multer";

const currentFile = fileURLToPath(import.meta.url);
const projectRoot = path.dirname(path.dirname(currentFile));
const distDirectory = path.join(projectRoot, "dist");
const publicDirectory = path.join(projectRoot, "public");
const uploadDirectory = process.env.UPLOAD_DIRECTORY || path.join(publicDirectory, "uploads", "products");
const port = Number(process.env.PORT || 3000);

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
    callback(new Error("Only JPG and PNG images are allowed."));
  },
});

const app = express();
app.disable("x-powered-by");

app.post("/api/upload", upload.single("image"), (request, response) => {
  if (!request.file) {
    response.status(400).json({ error: "No image was uploaded." });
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
    response.status(413).json({ error: "Image must be 5MB or smaller." });
    return;
  }
  response.status(415).json({ error: error.message || "Could not upload image." });
});

app.listen(port, () => {
  console.log(`Dai Tin server listening on http://localhost:${port}`);
});
