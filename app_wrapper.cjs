// CloudLinux/cPanel runs Node.js applications through Phusion Passenger.
// Passenger loads this CommonJS file directly, so npm's --env-file option is
// not involved. Load the production database variables before importing the
// existing ESM server.
const path = require("node:path");

try {
  process.loadEnvFile(path.join(__dirname, "infrastructure", ".env"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  console.warn(
    "Không tìm thấy infrastructure/.env; sử dụng biến môi trường từ hosting.",
  );
}

import("./server/index.mjs").catch((error) => {
  console.error("Không thể khởi động ứng dụng Đại Tín 111:", error);
  process.exitCode = 1;
});
