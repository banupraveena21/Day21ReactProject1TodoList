import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AddTodo from './components/AddTodo'
import TodoList from './features/todos/todoList'

function App() {
  return (
    <div className="max-w-xl mx-auto mt-10 px-4">
      <h1 className="text-2xl font-bold text-center">📝 Todo List</h1>
      <AddTodo />
      <TodoList />
    </div>
  );
}

export default App;
