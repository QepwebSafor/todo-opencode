import { useState, KeyboardEvent } from 'react'
import styles from '@/styles/Home.module.css'

interface Todo {
  id: number
  text: string
  done: boolean
}

interface Props {
  todo: Todo
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, text: string) => void
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  function startEdit() {
    setEditText(todo.text)
    setEditing(true)
  }

  function saveEdit() {
    const text = editText.trim()
    if (text && text !== todo.text) onEdit(todo.id, text)
    setEditing(false)
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') setEditing(false)
  }

  if (editing) {
    return (
      <li className={styles.item}>
        <input
          className={styles.editInput}
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={saveEdit}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      </li>
    )
  }

  return (
    <li className={styles.item}>
      <span
        className={todo.done ? styles.done : styles.text}
        onClick={() => onToggle(todo.id)}
        onDoubleClick={startEdit}
      >
        {todo.text}
      </span>
      <button className={styles.delBtn} onClick={() => onDelete(todo.id)}>x</button>
    </li>
  )
}
