'use client'

import { useState, useCallback } from 'react'
import { Todo, TodoStats } from '@/types/todo'
import { generateId } from '@/utils/helpers'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])

  const addTodo = useCallback((text: string) => {
    if (text.trim() === '') return
    
    const newTodo: Todo = {
      id: generateId(),
      text: text.trim(),
      completed: false,
      createdAt: new Date()
    }
    
    setTodos(prev => [newTodo, ...prev])
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id 
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    )
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(todo => !todo.completed))
  }, [])

  const getStats = useCallback((): TodoStats => {
    const total = todos.length
    const completed = todos.filter(todo => todo.completed).length
    const pending = total - completed
    
    return { total, completed, pending }
  }, [todos])

  return {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    clearCompleted,
    getStats
  }
}
