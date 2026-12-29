// Exp 6: Express server that serves a separate HTML file for each route, read with the fs module
// Run: node exp06-static-pages.js, then open http://localhost:5002/
import express from "express";
import fs from "fs";
import path from "path";

const app = express();
const pagesDir = path.join(import.meta.dirname, "exp06-pages");

// Read an HTML file from disk and send it as the response
function sendPage(res, fileName) {
  const html = fs.readFileSync(path.join(pagesDir, fileName), "utf-8");
  res.type("html").send(html);
}

app.get("/", (req, res) => sendPage(res, "index.html"));
app.get("/about", (req, res) => sendPage(res, "about.html"));
app.get("/contact", (req, res) => sendPage(res, "contact.html"));

app.listen(5002, () => {
  console.log("Pages running on http://localhost:5002");
});
