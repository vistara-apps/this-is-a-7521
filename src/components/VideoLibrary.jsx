import React, { useState } from 'react'
import { useApp } from '../contexts/AppContext'
import { Search, Filter, Video, Play, Trash2, Plus } from 'lucide-react'

function VideoLibrary({ onVideoSelect, onClipEdit }) {
  const { state, dispatch } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredVideos = state.videos.filter(video => {
    const matchesSearch = video.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         video.transcription.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || video.processedStatus === filterStatus
    return matchesSearch && matchesFilter
  })

  const getVideoClips = (videoId) => {
    return state.clips.filter(clip => clip.videoId === videoId)
  }

  const deleteVideo = (videoId, e) => {
    e.stopPropagation()
    if (confirm('Are you sure you want to delete this video and all its clips?')) {
      dispatch({ type: 'DELETE_VIDEO', payload: videoId })
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <h1 className="text-4xl font-bold text-text">Video Library</h1>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search videos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent w-full sm:w-64"
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Videos</option>
            <option value="completed">Processed</option>
            <option value="processing">Processing</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {filteredVideos.length === 0 ? (
        <div className="text-center py-12">
          <Video className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No videos found</h3>
          <p className="text-gray-600">
            {searchTerm || filterStatus !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Upload your first video to get started'
            }
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const clips = getVideoClips(video.videoId)
            
            return (
              <div
                key={video.videoId}
                className="card hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onVideoSelect(video)}
              >
                <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                  {video.videoUrl ? (
                    <video
                      src={video.videoUrl}
                      className="w-full h-full object-cover"
                      preload="metadata"
                    />
                  ) : (
                    <Video className="w-12 h-12 text-gray-400" />
                  )}
                  
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Play className="w-12 h-12 text-white" />
                  </div>
                  
                  <button
                    onClick={(e) => deleteVideo(video.videoId, e)}
                    className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="font-medium text-gray-900 truncate">{video.fileName}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <span>{Math.round(video.duration)}s</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        video.processedStatus === 'completed'
                          ? 'bg-green-100 text-green-800'
                          : video.processedStatus === 'processing'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {video.processedStatus}
                      </span>
                    </div>
                  </div>
                  
                  {video.sceneTags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {video.sceneTags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      {video.sceneTags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          +{video.sceneTags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      {clips.length} clip{clips.length !== 1 ? 's' : ''}
                    </span>
                    
                    {video.processedStatus === 'completed' && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onVideoSelect(video)
                        }}
                        className="flex items-center space-x-1 text-primary hover:text-blue-700 text-sm font-medium"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Create Clip</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default VideoLibrary