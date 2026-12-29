import { useState } from 'react'
import TodoItem from './TodoItem.jsx'

export default function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])

  function addTodo(event) {
    event.preventDefault()
    if (text.trim() === '') return

    const newTodo = { id: Date.now(), text: text.trim(), completed: false }
    setTodos([...todos, newTodo])
    setText('')
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  return (
    <div>
      <h1>Todo App</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Enter task"
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        ))}
      </ul>

      <p>
        Completed: {todos.filter((todo) => todo.completed).length} / {todos.length}
      </p>
    </div>
  )
}
