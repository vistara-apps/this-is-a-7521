import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Video, Clock, Play } from 'lucide-react'

function RecentActivity({ onVideoSelect }) {
  const { state } = useApp()
  
  const recentVideos = state.videos
    .sort((a, b) => new Date(b.uploadTimestamp) - new Date(a.uploadTimestamp))
    .slice(0, 5)

  if (recentVideos.length === 0) {
    return (
      <div className="card">
        <h3 className="text-2xl font-semibold mb-4">Recent Activity</h3>
        <div className="text-center py-8 text-gray-500">
          <Video className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No videos uploaded yet</p>
          <p className="text-sm">Upload your first video to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card">
      <h3 className="text-2xl font-semibold mb-4">Recent Activity</h3>
      
      <div className="space-y-3">
        {recentVideos.map((video) => (
          <div
            key={video.videoId}
            className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            onClick={() => onVideoSelect(video)}
          >
            <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-gray-600" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">
                {video.fileName}
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <Clock className="w-3 h-3" />
                <span>{new Date(video.uploadTimestamp).toLocaleDateString()}</span>
                <span>•</span>
                <span>{Math.round(video.duration)}s</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 text-xs rounded-full ${
                video.processedStatus === 'completed'
                  ? 'bg-green-100 text-green-800'
                  : video.processedStatus === 'processing'
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {video.processedStatus}
              </span>
              <Play className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentActivity