'use client'

import { Todo } from '@/types/todo'
import { formatDate } from '@/utils/helpers'

interface TodoItemProps {
  todo: Todo
  onToggle: () => void
  onDelete: () => void
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className={`todo-item ${todo.completed ? 'todo-completed' : ''}`}>
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={onToggle}
          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
        />
        
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium ${
            todo.completed 
              ? 'line-through text-gray-500' 
              : 'text-gray-900'
          }`}>
            {todo.text}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Created {formatDate(todo.createdAt)}
          </p>
        </div>
        
        <button
          onClick={onDelete}
          className="text-red-500 hover:text-red-700 p-1 rounded transition-colors"
          title="Delete todo"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  )
}
