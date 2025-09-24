import React, { useState, useEffect } from 'react'
import { AppProvider } from './contexts/AppContext'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import VideoLibrary from './components/VideoLibrary'
import ClipEditor from './components/ClipEditor'
import SubscriptionModal from './components/SubscriptionModal'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedVideo, setSelectedVideo] = useState(null)
  const [selectedClip, setSelectedClip] = useState(null)

  const handleVideoSelect = (video) => {
    setSelectedVideo(video)
    setCurrentView('clipEditor')
  }

  const handleClipEdit = (clip) => {
    setSelectedClip(clip)
    setCurrentView('clipEditor')
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header currentView={currentView} setCurrentView={setCurrentView} />
        
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentView === 'dashboard' && (
            <Dashboard onVideoSelect={handleVideoSelect} />
          )}
          
          {currentView === 'library' && (
            <VideoLibrary 
              onVideoSelect={handleVideoSelect}
              onClipEdit={handleClipEdit}
            />
          )}
          
          {currentView === 'clipEditor' && (
            <ClipEditor 
              video={selectedVideo}
              clip={selectedClip}
              onBack={() => setCurrentView('library')}
            />
          )}
        </main>

        <SubscriptionModal />
      </div>
    </AppProvider>
  )
}

export default App