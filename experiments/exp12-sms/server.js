// Exp 12: Student Management System server
// Serves the REST API under /api/students and the built React app from client/dist
import express from "express";
import path from "path";
import { MongoClient, ObjectId } from "mongodb";

const PORT = process.env.PORT || 5004;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DIST = path.join(import.meta.dirname, "client", "dist");

const client = new MongoClient(MONGO_URI);
const app = express();
app.use(express.json());

let students;

// Turn a string id into an ObjectId, or return null if the id is not valid
function toId(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/students", async (req, res) => {
  res.json(await students.find().toArray());
});

app.post("/api/students", async (req, res) => {
  const { name, age, course } = req.body;
  if (!name || age === undefined || !course) {
    return res.status(400).json({ message: "name, age and course are required" });
  }

  const doc = { name, age: Number(age), course };
  const result = await students.insertOne(doc);
  res.status(201).json({ _id: result.insertedId, ...doc });
});

app.put("/api/students/:id", async (req, res) => {
  const id = toId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid id" });

  const { name, age, course } = req.body;
  const update = {};
  if (name !== undefined) update.name = name;
  if (age !== undefined) update.age = Number(age);
  if (course !== undefined) update.course = course;

  const result = await students.findOneAndUpdate(
    { _id: id },
    { $set: update },
    { returnDocument: "after" }
  );
  if (!result) return res.status(404).json({ message: "Student not found" });
  res.json(result);
});

app.delete("/api/students/:id", async (req, res) => {
  const id = toId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid id" });

  const result = await students.deleteOne({ _id: id });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json({ message: "Student deleted" });
});

// Unknown API paths get a JSON 404, not the React page
app.use("/api", (req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Built React app, with a fallback to index.html so client-side routes still load
app.use(express.static(DIST));
app.use((req, res) => {
  res.sendFile(path.join(DIST, "index.html"));
});

async function start() {
  await client.connect();
  students = client.db("smsDB").collection("students");

  app.listen(PORT, () => {
    console.log(`SMS running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Startup error:", err.message);
  process.exitCode = 1;
});
