// Final MERN project: Task Manager API (Express + MongoDB) that also serves the React build
import express from "express";
import mongoose from "mongoose";
import path from "path";

const PORT = process.env.PORT || 5005;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskManagerDB";
const DIST = path.join(import.meta.dirname, "client", "dist");

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
  },
  { timestamps: true }
);
const Task = mongoose.model("Task", taskSchema);

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", database: mongoose.connection.readyState === 1 ? "connected" : "disconnected" });
});

// Read all tasks, newest first
app.get("/api/tasks", async (req, res) => {
  res.json(await Task.find().sort({ createdAt: -1 }));
});

// Create a task
app.post("/api/tasks", async (req, res) => {
  try {
    const task = await Task.create({ title: req.body.title });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update a task's title or done status
app.put("/api/tasks/:id", async (req, res) => {
  try {
    const update = {};
    if (req.body.title !== undefined) update.title = req.body.title;
    if (req.body.done !== undefined) update.done = req.body.done;

    const task = await Task.findByIdAndUpdate(req.params.id, update, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete a task
app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Unknown API paths get JSON, not the React page
app.use("/api", (req, res) => {
  res.status(404).json({ message: "Not found" });
});

// React build, with fallback to index.html for client-side routes
app.use(express.static(DIST));
app.use((req, res) => {
  res.sendFile(path.join(DIST, "index.html"));
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Task Manager running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Could not connect to MongoDB:", err.message);
    process.exitCode = 1;
  });
