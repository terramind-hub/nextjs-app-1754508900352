'use client'

import { useState, FormEvent } from 'react'

interface TodoFormProps {
  onAddTodo: (text: string) => void
}

export default function TodoForm({ onAddTodo }: TodoFormProps) {
  const [text, setText] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (text.trim()) {
      onAddTodo(text)
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex space-x-3">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
          className="input-field flex-1"
          maxLength={200}
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add Todo
        </button>
      </div>
      
      {text.length > 150 && (
        <div className="mt-2 text-sm text-gray-500">
          {200 - text.length} characters remaining
        </div>
      )}
    </form>
  )
}
