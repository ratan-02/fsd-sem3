import express from "express";
import fs from "fs";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/api/products", (req, res) => {
  const data = fs.readFileSync("products.json", "utf-8");

  const products = JSON.parse(data);

  res.json(products);
});

app.post("/api/products", (req, res) => {
  const data = fs.readFileSync("products.json", "utf-8");

  const products = JSON.parse(data);

  const newProduct = {
    id: Math.max(0, ...products.map((p) => p.id)) + 1,
    name: req.body.name,
    price: req.body.price,
    category: req.body.category,
  };

  products.push(newProduct);

  fs.writeFileSync("products.json", JSON.stringify(products, null, 2));

  res.json(newProduct);
});

// DELETE product
app.delete("/api/products/:id", (req, res) => {
  const data = fs.readFileSync("products.json", "utf-8");

  let products = JSON.parse(data);

  const id = parseInt(req.params.id);

  products = products.filter((product) => product.id !== id);

  fs.writeFileSync("products.json", JSON.stringify(products, null, 2));

  res.json({
    message: "Product deleted successfully",
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});