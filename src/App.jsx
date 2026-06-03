import React, { useState } from 'react'
import "./App.css"

function App() {
    const [todos,setTodos] = useState([
        { id: 1, text: "React", completed: false },
        { id: 2, text: "C++", completed: false },
        { id: 3, text: "Python", completed: false },
        { id: 4, text: "Vibe Coding", completed: false },
        { id: 5, text: "JavaScript", completed: false },
    ]);
    const [input,setInput] = useState("");
    const handleInputChange = (e) => {
        setInput(e.target.value);
    }
    const handleAddTodo = (e) => {
        e.preventDefault();
        const text = input.trim();
        if (!text) return;
        setTodos([{ id: todos.length + 1, text, completed: false }, ...todos]);
        setInput("");
    }

    const handleCompleteTodo = (id) => {
        setTodos(todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, completed: !todo.completed };
            }
            return todo;
        }));
    }

    const handleDeleteTodo = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
    }
  return (
    <>
        <div className="container">
        <div className="title">Todo</div>
        <form className="form" onSubmit={handleAddTodo}>
            <input type="text" placeholder="Add todo" className="input" value={input} onChange={handleInputChange} />
            <button type="submit" className="btn">Add</button>
        </form>
        <div className="list">
        {
            todos.map(todo=>{
                return (
                    <div className={`item ${todo.completed ? "completed" : ""}`} key={todo.id}>
                        <input type="checkbox" checked={todo.completed} onChange={() => handleCompleteTodo(todo.id)} />
                        <span>{todo.text}</span>
                        <button type="button" className="btn btn-delete" onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
                    </div>
                );
            })
        }
        </div>
        </div>
        

    </>
  )
}

export default App