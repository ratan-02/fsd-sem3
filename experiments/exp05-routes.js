// Exp 5: routes that handle GET, POST, PUT and DELETE
// Run: node exp05-routes.js
import express from "express";

const app = express();
app.use(express.json());

// In-memory data for this experiment
let items = [
  { id: 1, name: "Pen" },
  { id: 2, name: "Notebook" },
];
let nextId = 3;

// GET all items
app.get("/items", (req, res) => {
  res.json(items);
});

// POST: add an item
app.post("/items", (req, res) => {
  const item = { id: nextId++, name: req.body.name };
  items.push(item);
  res.status(201).json(item);
});

// PUT: replace an item by id
app.put("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find((i) => i.id === id);
  if (!item) return res.status(404).json({ message: "Item not found" });

  item.name = req.body.name;
  res.json(item);
});

// DELETE: remove an item by id
app.delete("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!items.some((i) => i.id === id)) {
    return res.status(404).json({ message: "Item not found" });
  }

  items = items.filter((i) => i.id !== id);
  res.json({ message: "Item deleted" });
});

app.listen(5001, () => {
  console.log("Routes running on http://localhost:5001/items");
});
