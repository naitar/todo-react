import "./App.css"
import { useState } from "react"

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Learn JavaScript", completed: false },
    { id: 3, text: "Learn CSS", completed: false },
  ])
  const [input, setInput] = useState("")

  const addTodo = (e) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ])
    setInput("")
  }

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
  }

  return (
    <div className="container">
      <h1 className="title">Todo</h1>

      <form className="form" onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Add todo"
          className="input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className="btn">
          Add
        </button>
      </form>

      <div className="list">
        {todos.length === 0 ? (
          <p className="empty">No todos yet.</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className={`item ${todo.completed ? "completed" : ""}`}
            >
              <label className="todo-label">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </label>
              <button
                type="button"
                className="btn btn-delete"
                onClick={() => deleteTodo(todo.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
