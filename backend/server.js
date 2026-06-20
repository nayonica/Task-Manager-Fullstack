const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let tasks = [
  { id: 1, taskName: "Learn React", completed: false },
  { id: 2, taskName: "Build Backend", completed: true }
];

// Home route
app.get("/", (req, res) => {
  res.send("Task Manager Backend Running");
});

// Get all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Add new task
app.post("/tasks", (req, res) => {
  const { taskName } = req.body;

  if (!taskName || taskName.trim() === "") {
    return res.status(400).json({ message: "Task name is required" });
  }

  const newTask = {
    id: Date.now(),
    taskName,
    completed: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);

  tasks = tasks.filter((task) => task.id !== taskId);

  res.json({ message: "Task deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});