import { useState, useEffect, useMemo } from 'react'
import styles from '@/styles/Home.module.css'
import TodoInput from '@/components/TodoInput'
import TodoList from '@/components/TodoList'
import TodoFilters from '@/components/TodoFilters'
import TodoFooter from '@/components/TodoFooter'

interface Todo {
  id: number
  text: string
  done: boolean
}

type Filter = 'all' | 'active' | 'completed'

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [filter, setFilter] = useState<Filter>('all')

  useEffect(() => {
    const saved = localStorage.getItem('todos')
    if (saved) setTodos(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.done)
    if (filter === 'completed') return todos.filter(t => t.done)
    return todos
  }, [todos, filter])

  const remaining = todos.filter(t => !t.done).length
  const hasCompleted = todos.some(t => t.done)

  function addTodo(text: string) {
    setTodos([...todos, { id: Date.now(), text, done: false }])
  }

  function toggleTodo(id: number) {
    setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter(t => t.id !== id))
  }

  function editTodo(id: number, text: string) {
    setTodos(todos.map(t => t.id === id ? { ...t, text } : t))
  }

  function clearCompleted() {
    setTodos(todos.filter(t => !t.done))
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Todo List</h1>
      <TodoInput onAdd={addTodo} />
      <TodoFilters filter={filter} onChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
      <TodoFooter remaining={remaining} hasCompleted={hasCompleted} onClear={clearCompleted} />
    </div>
  )
}
