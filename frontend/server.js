const express = require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// In Kubernetes, the browser reaches the backend through
// `kubectl port-forward svc/backend-service 5000:5000` on the host machine,
// so the browser-side JS calls http://localhost:5000 directly.
const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:5000";

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/", (req, res) => {
  const filePath = path.join(__dirname, "public", "index.html");
  fs.readFile(filePath, "utf8", (err, html) => {
    if (err) return res.status(500).send("Error loading page");
    const rendered = html.replace("__API_BASE_URL__", API_BASE_URL);
    res.send(rendered);
  });
});

app.use(express.static(path.join(__dirname, "public")));

app.listen(PORT, () => {
  console.log(`Frontend listening on port ${PORT}`);
  console.log(`API_BASE_URL = "${API_BASE_URL}"`);
});
