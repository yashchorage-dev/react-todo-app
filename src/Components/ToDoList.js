import React, { useState, useEffect } from "react";
import "./ToDoList.css";

function ToDoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error("Error loading tasks:", err));
  }, []);

  const handleTask = () => {
    if (task.trim() !== "") {
      const newTask = { text: task, completed: false };

      fetch("http://localhost:5000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newTask),
      })
        .then((res) => res.json())
        .then((data) => {
          setTasks([...tasks, data]);
          setTask("");
        })
        .catch((err) => console.error("Error adding task:", err));
    }
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE",
    })
      .then(() => setTasks(tasks.filter((t) => t.id !== id)))
      .catch((err) => console.error("Error deleting task:", err));
  };

  const toggleComplete = (id) => {
    const taskToToggle = tasks.find((t) => t.id === id);
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !taskToToggle.completed }),
    })
      .then(() => {
        setTasks(
          tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          )
        );
      })
      .catch((err) => console.error("Error toggling complete:", err));
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const saveEdit = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: editingText }),
    })
      .then(() => {
        setTasks(
          tasks.map((t) => (t.id === id ? { ...t, text: editingText } : t))
        );
        setEditingId(null);
        setEditingText("");
      })
      .catch((err) => console.error("Error updating task:", err));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="todo-container">
      <h1>My To-Do List</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a Task"
      />
      <button onClick={handleTask}>Add Task</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id} style={{ margin: "10px 0" }}>
            {editingId === t.id ? (
              <>
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                />
                <button onClick={() => saveEdit(t.id)}>Save</button>
                <button onClick={cancelEdit}>Cancel</button>
              </>
            ) : (
              <>
                <input
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => toggleComplete(t.id)}
                />
                <span
                  style={{
                    textDecoration: t.completed ? "line-through" : "none",
                    marginLeft: "8px",
                  }}
                >
                  {t.text}
                </span>
                <button onClick={() => startEdit(t.id, t.text)}>Edit</button>
                <button onClick={() => handleDelete(t.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ToDoList;
