'use client'

import { TodoStats } from '@/types/todo'

interface HeaderProps {
  stats: TodoStats
  onClearCompleted: () => void
}

export default function Header({ stats, onClearCompleted }: HeaderProps) {
  return (
    <header className="text-center mb-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">
        📝 Todo App
      </h1>
      
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 mb-6">
        <div className="flex justify-center space-x-6 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-gray-600">Total</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
            <div className="text-gray-600">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            <div className="text-gray-600">Pending</div>
          </div>
        </div>
        
        {stats.completed > 0 && (
          <div className="mt-4">
            <button
              onClick={onClearCompleted}
              className="btn-secondary text-sm"
            >
              Clear Completed ({stats.completed})
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
