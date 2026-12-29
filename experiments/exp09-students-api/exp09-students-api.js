// Exp 9: REST API with Express and MongoDB for the students collection
// Routes: POST /students, GET /students, PUT /students/:id, DELETE /students/:id
// Run: node exp09-students-api.js   (env: PORT, MONGO_URI, default port 5003)
import express from "express";
import { MongoClient, ObjectId } from "mongodb";

const PORT = process.env.PORT || 5003;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";

const client = new MongoClient(MONGO_URI);
const app = express();
app.use(express.json());

let students;

// Turn a string id into an ObjectId, or return null if the id is not valid
function toId(id) {
  return ObjectId.isValid(id) ? new ObjectId(id) : null;
}

// POST /students: add a student
app.post("/students", async (req, res) => {
  const { name, age, course } = req.body;
  if (!name || age === undefined || !course) {
    return res.status(400).json({ message: "name, age and course are required" });
  }

  const result = await students.insertOne({ name, age: Number(age), course });
  res.status(201).json({ _id: result.insertedId, name, age: Number(age), course });
});

// GET /students: all students
app.get("/students", async (req, res) => {
  res.json(await students.find().toArray());
});

// PUT /students/:id: update a student by id
app.put("/students/:id", async (req, res) => {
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

// DELETE /students/:id: delete a student by id
app.delete("/students/:id", async (req, res) => {
  const id = toId(req.params.id);
  if (!id) return res.status(400).json({ message: "Invalid id" });

  const result = await students.deleteOne({ _id: id });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: "Student not found" });
  }
  res.json({ message: "Student deleted" });
});

async function start() {
  await client.connect();
  students = client.db("studentDB").collection("students");

  app.listen(PORT, () => {
    console.log(`Students API running on http://localhost:${PORT}/students`);
  });
}

start().catch((err) => {
  console.error("Startup error:", err.message);
  process.exitCode = 1;
});
