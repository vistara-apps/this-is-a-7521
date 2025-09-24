import React from 'react'
import VideoUploader from './VideoUploader'
import RecentActivity from './RecentActivity'
import QuickStats from './QuickStats'

function Dashboard({ onVideoSelect }) {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-text mb-4">
          Your AI-powered video editor
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Create instantly shareable social clips from your videos
        </p>
      </div>

      <QuickStats />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <VideoUploader />
        <RecentActivity onVideoSelect={onVideoSelect} />
      </div>
    </div>
  )
}

export default Dashboard