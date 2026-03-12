import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([
    {
      id: 1,
      text: "Futbol",
      isCompleted: false,
    },
    {
      id: 2,
      text: "Dars",
      isCompleted: false,
    },
    {
      id: 3,
      text: "Uxlash",
      isCompleted: false,
    },
  ]);

  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleAdd = () => {
    if (text.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text, isCompleted: false }]);
    setText("");
  };

  const handleDelete = (id) => {
    const filtered = todos.filter((todo) => todo.id !== id);
    setTodos(filtered);
  };

  const handleToggle = (id) => {
    const updated = todos.map((todo) =>
      todo.id === id
        ? { ...todo, isCompleted: !todo.isCompleted }
        : todo
    );
    setTodos(updated);
  };

  return (
    <div className="container">
      <div className="todo-card">

        <h1>Todo App</h1>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAdd();
          }}
          className="form"
        >
          <input
            value={text}
            onChange={handleChange}
            type="text"
            placeholder="Add new todo..."
          />

          <button>Add</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">

              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => handleToggle(todo.id)}
              />

              <span
                className={todo.isCompleted ? "completed" : ""}
              >
                {todo.text}
              </span>

              <button
                className="delete-btn"
                onClick={() => handleDelete(todo.id)}
              >
                🗑
              </button>

            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}