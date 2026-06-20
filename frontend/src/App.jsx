import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Fetch all tasks
  const fetchTasks = () => {
    axios
      .get("http://localhost:5000/tasks")
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.log("Error fetching tasks:", error);
      });
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const handleAddTask = async () => {
    if (newTask.trim() === "") {
      alert("Please enter a task");
      return;
    }

    try {
      await axios.post("http://localhost:5000/tasks", {
        taskName: newTask
      });

      setNewTask("");
      fetchTasks();
    } catch (error) {
      console.log("Error adding task:", error);
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log("Error deleting task:", error);
    }
  };

  return (
    <div className="app-container">
      <div className="task-card">
        <h1 className="title">Task Manager</h1>
        <p className="subtitle">Manage your daily tasks easily</p>

        <div className="task-input-section">
          <input
            type="text"
            placeholder="Enter a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="task-input"
          />
          <button onClick={handleAddTask} className="add-btn">
            Add Task
          </button>
        </div>

        <h2 className="list-title">Task List</h2>

        {tasks.length === 0 ? (
          <p className="empty-text">No tasks found</p>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task.id} className="task-item">
                <div className="task-info">
                  <span className="task-name">{task.taskName}</span>
                  <span className={`task-status ${task.completed ? "completed" : "pending"}`}>
                    {task.completed ? "Completed" : "Pending"}
                  </span>
                </div>

                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;