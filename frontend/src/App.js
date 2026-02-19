import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchTasks = () => {
    axios.get("http://127.0.0.1:5000/tasks")
      .then(res => setTasks(res.data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (!title) return;

    axios.post("http://127.0.0.1:5000/tasks", { title })
      .then(() => {
        setTitle("");
        fetchTasks();
      });
  };

  const deleteTask = (id) => {
    axios.delete(`http://127.0.0.1:5000/tasks/${id}`)
      .then(fetchTasks);
  };

  const toggleComplete = (id) => {
    axios.put(`http://127.0.0.1:5000/tasks/${id}`)
      .then(fetchTasks);
  };

  const startEdit = (task) => {
    setTitle(task.title);
    setEditId(task.id);
  };

  const updateTask = () => {
    axios.patch(`http://127.0.0.1:5000/tasks/${editId}`, {
      title
    }).then(() => {
      setTitle("");
      setEditId(null);
      fetchTasks();
    });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Task Manager</h2>

        <div className="input-group">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task..."
          />

          {editId ? (
            <button onClick={updateTask}>Update</button>
          ) : (
            <button onClick={addTask}>Add</button>
          )}
        </div>

        <ul>
          {tasks.map(task => (
            <li key={task.id} className="task-row">
              <span
                onClick={() => toggleComplete(task.id)}
                style={{
                  cursor: "pointer",
                  textDecoration: task.completed
                    ? "line-through"
                    : "none"
                }}
              >
                {task.title}
              </span>

              <div>
                <button onClick={() => startEdit(task)}>
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default App;
