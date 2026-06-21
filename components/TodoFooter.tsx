import styles from '@/styles/Home.module.css'

interface Props {
  remaining: number
  hasCompleted: boolean
  onClear: () => void
}

export default function TodoFooter({ remaining, hasCompleted, onClear }: Props) {
  return (
    <div className={styles.footer}>
      <span className={styles.count}>{remaining} item{remaining !== 1 ? 's' : ''} left</span>
      {hasCompleted && (
        <button className={styles.clearBtn} onClick={onClear}>
          Clear completed
        </button>
      )}
    </div>
  )
}
