import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

 const addTask = async () => {
  if (task.trim() === "") return;

  if (editId) {
    // UPDATE existing task
    await fetch(`http://localhost:5000/api/tasks/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: task })
    });
    setEditId(null); // exit edit mode
  } else {
    // ADD new task
    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: task, completed: false })
    });
  }

  setTask("");     // clear input
  fetchTasks();    // refresh list
};

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE"
    });
    fetchTasks();
  };

const toggleComplete = async (task) => {
  await fetch(`http://localhost:5000/api/tasks/${task._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      completed: !task.completed
    })
  });

  fetchTasks(); // reload tasks
};

const [editId, setEditId] = useState(null);
const startEdit = (task) => {
  setTask(task.text);     // put text into input
  setEditId(task._id);    // remember which task we edit
};

  return (
    <div className="container">
      <h1>MERN To-Do App</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
  {editId ? "Update" : "Add"}
</button>


      <ul>
        {tasks.map((t) => (
          <li key={t._id}>
  <span
    onClick={() => toggleComplete(t)}
    style={{
      textDecoration: t.completed ? "line-through" : "none",
      cursor: "pointer"
    }}
  >
    {t.text}
  </span>

  <button onClick={() => startEdit(t)}>✏</button>
  <button onClick={() => deleteTask(t._id)}>❌</button>
</li>


        ))}
      </ul>
    </div>
  );




}

export default App;
