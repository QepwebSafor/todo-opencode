import styles from '@/styles/Home.module.css'

type Filter = 'all' | 'active' | 'completed'

interface Props {
  filter: Filter
  onChange: (filter: Filter) => void
}

const FILTERS: Filter[] = ['all', 'active', 'completed']

export default function TodoFilters({ filter, onChange }: Props) {
  return (
    <div className={styles.filters}>
      {FILTERS.map(f => (
        <button
          key={f}
          className={filter === f ? styles.filterActive : styles.filterBtn}
          onClick={() => onChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  )
}
