import { useState } from 'react'
import type { KeyboardEvent } from 'react'

interface Props {
  onAdd: (text: string) => void
  onToggleAll: () => void
  hasItems: boolean
  allCompleted: boolean
}

export function TodoInput({ onAdd, onToggleAll, hasItems, allCompleted }: Props) {
  const [text, setText] = useState('')

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onAdd(text)
      setText('')
    }
  }

  return (
    <div className="input-area">
      {hasItems && (
        <button
          className={`toggle-all-btn${allCompleted ? ' all-complete' : ''}`}
          onClick={onToggleAll}
          aria-label="Toggle all todos"
        >
          ❯
        </button>
      )}
      <input
        className="new-todo"
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
    </div>
  )
}
