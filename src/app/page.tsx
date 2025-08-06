'use client'

import { useState } from 'react'
import TodoForm from '@/components/TodoForm'
import TodoList from '@/components/TodoList'
import Header from '@/components/Header'
import { Todo } from '@/types/todo'
import { useTodos } from '@/hooks/useTodos'

export default function Home() {
  const {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    getStats
  } = useTodos()

  const stats = getStats()

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Header stats={stats} onClearCompleted={clearCompleted} />
      
      <div className="space-y-6">
        <TodoForm onAddTodo={addTodo} />
        <TodoList 
          todos={todos} 
          onToggleTodo={toggleTodo} 
          onDeleteTodo={deleteTodo} 
        />
      </div>
      
      {todos.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No todos yet. Add one above to get started! 📝
          </p>
        </div>
      )}
    </div>
  )
}
