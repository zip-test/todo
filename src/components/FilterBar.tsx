import type { Filter } from '../types'

interface Props {
  filter: Filter
  onFilter: (f: Filter) => void
  activeCount: number
  completedCount: number
  onClearCompleted: () => void
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export function FilterBar({ filter, onFilter, activeCount, completedCount, onClearCompleted }: Props) {
  return (
    <footer className="todo-footer">
      <span className="todo-count">
        <strong>{activeCount}</strong> {activeCount === 1 ? 'item' : 'items'} left
      </span>
      <nav className="filters">
        {FILTERS.map(({ value, label }) => (
          <button
            key={value}
            className={`filter-btn${filter === value ? ' selected' : ''}`}
            onClick={() => onFilter(value)}
          >
            {label}
          </button>
        ))}
      </nav>
      {completedCount > 0 && (
        <button className="clear-completed" onClick={onClearCompleted}>
          Clear completed
        </button>
      )}
    </footer>
  )
}
