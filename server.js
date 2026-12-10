const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_BASE_URL = (process.env.PUBLIC_BASE_URL || "").replace(/\/+$/, "");
const UPLOAD_DIR = path.join(__dirname, "uploads");
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.use(express.static(path.join(__dirname, "public")));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().slice(0, 10);
    cb(null, crypto.randomUUID() + ext);
  }
});

const allowed = new Set([
  "video/mp4", "video/webm", "video/quicktime", "video/x-matroska",
  "video/ogg", "video/3gpp"
]);

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!allowed.has(file.mimetype)) return cb(new Error("Format video tidak didukung."));
    cb(null, true);
  }
});

app.post("/api/upload", upload.single("video"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Pilih video terlebih dahulu." });
  const id = path.parse(req.file.filename).name;
  const origin = PUBLIC_BASE_URL || `${req.protocol}://${req.get("host")}`;
  res.json({
    id,
    url: `${origin}/v/${encodeURIComponent(req.file.filename)}`,
    name: req.file.originalname,
    size: req.file.size
  });
});

// Public video page: anyone with the link can view it.
app.get("/v/:filename", (req, res) => {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(UPLOAD_DIR, filename);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return res.status(404).send("Video tidak ditemukan.");
  }
  res.sendFile(path.join(__dirname, "public", "watch.html"));
});

app.get("/media/:filename", (req, res) => {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(UPLOAD_DIR, filename);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return res.status(404).end("Video tidak ditemukan.");
  }
  res.sendFile(filePath);
});

app.get("/api/video/:filename", (req, res) => {
  const filename = path.basename(req.params.filename);
  const filePath = path.join(UPLOAD_DIR, filename);
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    return res.status(404).json({ error: "Video tidak ditemukan." });
  }
  res.json({ url: `/media/${encodeURIComponent(filename)}` });
});

app.use((err, _req, res, _next) => {
  const message = err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE"
    ? "Ukuran video maksimal 200 MB."
    : (err.message || "Upload gagal.");
  res.status(400).json({ error: message });
});

app.listen(PORT, () => console.log(`Video to Link berjalan di port ${PORT}`));
