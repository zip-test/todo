import './App.css'
import { useTodos } from './hooks/useTodos'
import { TodoInput } from './components/TodoInput'
import { TodoItem } from './components/TodoItem'
import { FilterBar } from './components/FilterBar'

export default function App() {
  const {
    todos,
    allTodosCount,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
    allCompleted,
  } = useTodos()

  return (
    <div className="app">
      <header className="app-header">
        <h1>todos</h1>
      </header>

      <main className="todo-card">
        <TodoInput
          onAdd={addTodo}
          onToggleAll={toggleAll}
          hasItems={allTodosCount > 0}
          allCompleted={allCompleted}
        />

        {todos.length > 0 && (
          <ul className="todo-list">
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={() => toggleTodo(todo.id)}
                onDelete={() => deleteTodo(todo.id)}
                onEdit={text => editTodo(todo.id, text)}
              />
            ))}
          </ul>
        )}

        {allTodosCount > 0 && (
          <FilterBar
            filter={filter}
            onFilter={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
        )}
      </main>

      {allTodosCount === 0 && (
        <p className="empty-hint">タスクを入力してEnterで追加できます</p>
      )}
    </div>
  )
}
