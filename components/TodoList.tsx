import TodoItem from './TodoItem'
import styles from '@/styles/Home.module.css'

interface Todo {
  id: number
  text: string
  done: boolean
}

interface Props {
  todos: Todo[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
  onEdit: (id: number, text: string) => void
}

export default function TodoList({ todos, onToggle, onDelete, onEdit }: Props) {
  return (
    <ul className={styles.list}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
