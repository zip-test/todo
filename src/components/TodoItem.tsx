import { useState, useRef, useEffect } from 'react'
import type { KeyboardEvent } from 'react'
import type { Todo } from '../types'

interface Props {
  todo: Todo
  onToggle: () => void
  onDelete: () => void
  onEdit: (text: string) => void
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (editing) inputRef.current?.focus()
  }, [editing])

  const startEdit = () => {
    setEditText(todo.text)
    setEditing(true)
  }

  const commit = () => {
    onEdit(editText)
    setEditing(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') commit()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setEditing(false)
    }
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}${editing ? ' editing' : ''}`}>
      {editing ? (
        <input
          ref={inputRef}
          className="todo-edit"
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <>
          <input
            type="checkbox"
            className="todo-toggle"
            checked={todo.completed}
            onChange={onToggle}
          />
          <label className="todo-label" onDoubleClick={startEdit}>
            {todo.text}
          </label>
          <button className="todo-destroy" onClick={onDelete} aria-label="Delete">
            ×
          </button>
        </>
      )}
    </li>
  )
}
