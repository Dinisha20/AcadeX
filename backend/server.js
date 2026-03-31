const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// upload
app.post("/upload", upload.single("file"), (req, res) => {
  res.send("Uploaded");
});

// get files
app.get("/files", (req, res) => {
  const files = fs.readdirSync("./uploads");
  res.json(files);
});

// serve files
app.use("/uploads", express.static("uploads"));

app.listen(5000, () => console.log("Server running on port 5000"));

/*const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "./fileData.json";

// create file if not exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// 🔥 UPLOAD WITH USER
app.post("/upload", upload.single("file"), (req, res) => {
  const user = req.body.user || "Unknown";
  const filename = req.file.filename;

  const data = JSON.parse(fs.readFileSync(DATA_FILE));

  data.push({ filename, user });

  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

  res.send("Uploaded successfully");
});

// 🔥 GET FILES WITH USER
app.get("/files", (req, res) => {
  const data = JSON.parse(fs.readFileSync(DATA_FILE));
  res.json(data);
});

// serve files
app.use("/uploads", express.static("uploads"));

app.listen(5000, () => console.log("Server running on port 5000"));*/