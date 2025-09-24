import React from 'react'
import { Video, Library, Settings, Crown } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

function Header({ currentView, setCurrentView }) {
  const { state, dispatch } = useApp()

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Video },
    { id: 'library', label: 'Library', icon: Library },
  ]

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Video className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold text-text">ClipCanvas</h1>
            </div>
            
            <nav className="hidden md:flex space-x-6">
              {navItems.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setCurrentView(id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentView === id
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600">
              <span className="capitalize">{state.user.subscriptionTier}</span>
              <span>•</span>
              <span>{state.user.processedMinutes}/{state.user.maxProcessedMinutes} min</span>
            </div>
            
            <button
              onClick={() => dispatch({ type: 'SHOW_SUBSCRIPTION_MODAL' })}
              className="flex items-center space-x-2 bg-accent text-white px-4 py-2 rounded-md hover:opacity-90 transition-opacity"
            >
              <Crown className="w-4 h-4" />
              <span className="hidden sm:inline">Upgrade</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header