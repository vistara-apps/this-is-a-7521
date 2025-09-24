import React, { useState, useRef, useEffect } from 'react'
import { useApp } from '../contexts/AppContext'
import { ArrowLeft, Play, Pause, Scissors, Type, Download, Save } from 'lucide-react'

function ClipEditor({ video, clip, onBack }) {
  const { state, dispatch } = useApp()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [startTime, setStartTime] = useState(clip?.startTime || 0)
  const [endTime, setEndTime] = useState(clip?.endTime || Math.min(video?.duration || 30, 30))
  const [textOverlay, setTextOverlay] = useState(clip?.customTextOverlay || '')
  const [showTextEditor, setShowTextEditor] = useState(false)
  const videoRef = useRef(null)

  useEffect(() => {
    if (video && !clip) {
      // Auto-generate suggested clips based on AI analysis
      generateSuggestedClips()
    }
  }, [video])

  const generateSuggestedClips = () => {
    if (!video || video.processedStatus !== 'completed') return

    // Simulate AI-suggested clips based on scene tags
    const suggestedClips = video.sceneTags.map((tag, index) => ({
      title: `${tag} moment`,
      startTime: index * 10,
      endTime: Math.min((index * 10) + 15, video.duration),
      confidence: 0.8 + (Math.random() * 0.2),
    }))

    // Auto-select the first suggested clip
    if (suggestedClips.length > 0) {
      const firstClip = suggestedClips[0]
      setStartTime(firstClip.startTime)
      setEndTime(firstClip.endTime)
    }
  }

  const togglePlayPause = () => {
    const videoElement = videoRef.current
    if (!videoElement) return

    if (isPlaying) {
      videoElement.pause()
    } else {
      videoElement.currentTime = startTime
      videoElement.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleTimeUpdate = () => {
    const videoElement = videoRef.current
    if (!videoElement) return

    const current = videoElement.currentTime
    setCurrentTime(current)

    // Auto-pause at end time
    if (current >= endTime) {
      videoElement.pause()
      setIsPlaying(false)
      videoElement.currentTime = startTime
    }
  }

  const handleSeek = (time) => {
    const videoElement = videoRef.current
    if (!videoElement) return

    videoElement.currentTime = time
    setCurrentTime(time)
  }

  const saveClip = () => {
    const clipId = clip?.clipId || Date.now().toString()
    const clipData = {
      clipId,
      videoId: video.videoId,
      startTime,
      endTime,
      customTextOverlay: textOverlay,
      creationTimestamp: new Date().toISOString(),
      outputUrl: `${video.videoUrl}#t=${startTime},${endTime}`, // Simplified for demo
    }

    if (clip) {
      dispatch({ type: 'UPDATE_CLIP', payload: clipData })
    } else {
      dispatch({ type: 'ADD_CLIP', payload: clipData })
    }

    alert('Clip saved successfully!')
  }

  const exportClip = () => {
    // In a real app, this would trigger video processing to create the actual clip file
    if (state.user.subscriptionTier === 'free' && state.clips.length >= 5) {
      dispatch({ type: 'SHOW_SUBSCRIPTION_MODAL' })
      return
    }

    alert('Exporting clip... (In a real app, this would download the video file)')
    saveClip()
  }

  if (!video) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No video selected</p>
        <button onClick={onBack} className="btn-primary mt-4">
          Go Back
        </button>
      </div>
    )
  }

  const duration = video.duration
  const clipDuration = endTime - startTime

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Library</span>
          </button>
          <h1 className="text-2xl font-bold text-text">{video.fileName}</h1>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={saveClip}
            className="btn-secondary flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save</span>
          </button>
          <button
            onClick={exportClip}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Clip</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative bg-black rounded-lg overflow-hidden">
            <video
              ref={videoRef}
              src={video.videoUrl}
              className="w-full h-auto"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={() => {
                if (videoRef.current) {
                  videoRef.current.currentTime = startTime
                }
              }}
            />
            
            {/* Text Overlay Preview */}
            {textOverlay && (
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <div className="bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg">
                  {textOverlay}
                </div>
              </div>
            )}
          </div>

          {/* Video Controls */}
          <div className="card">
            <div className="flex items-center space-x-4 mb-4">
              <button
                onClick={togglePlayPause}
                className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:opacity-90"
              >
                {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
              </button>
              
              <div className="flex-1">
                <div className="text-sm text-gray-600 mb-2">
                  {Math.round(currentTime)}s / {Math.round(duration)}s
                </div>
                <div className="relative">
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    {/* Full video progress */}
                    <div
                      className="h-2 bg-gray-400 rounded-full"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                  
                  {/* Clip selection overlay */}
                  <div
                    className="absolute top-0 h-2 bg-primary bg-opacity-50"
                    style={{
                      left: `${(startTime / duration) * 100}%`,
                      width: `${(clipDuration / duration) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Clip Trimming */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Scissors className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium">Clip Duration: {Math.round(clipDuration)}s</span>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Time (s)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={duration}
                    step="0.1"
                    value={Math.round(startTime * 10) / 10}
                    onChange={(e) => {
                      const newStart = parseFloat(e.target.value)
                      if (newStart < endTime) {
                        setStartTime(newStart)
                        handleSeek(newStart)
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Time (s)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max={duration}
                    step="0.1"
                    value={Math.round(endTime * 10) / 10}
                    onChange={(e) => {
                      const newEnd = parseFloat(e.target.value)
                      if (newEnd > startTime && newEnd <= duration) {
                        setEndTime(newEnd)
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Editing Panel */}
        <div className="space-y-4">
          {/* AI Suggested Clips */}
          {video.sceneTags.length > 0 && (
            <div className="card">
              <h3 className="font-semibold mb-3">AI Suggested Clips</h3>
              <div className="space-y-2">
                {video.sceneTags.map((tag, index) => {
                  const suggestedStart = index * 10
                  const suggestedEnd = Math.min(suggestedStart + 15, duration)
                  
                  return (
                    <button
                      key={index}
                      onClick={() => {
                        setStartTime(suggestedStart)
                        setEndTime(suggestedEnd)
                        handleSeek(suggestedStart)
                      }}
                      className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-primary hover:bg-blue-50 transition-colors"
                    >
                      <div className="font-medium text-sm">{tag} moment</div>
                      <div className="text-xs text-gray-600">
                        {Math.round(suggestedStart)}s - {Math.round(suggestedEnd)}s
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Text Overlay */}
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Text Overlay</h3>
              <button
                onClick={() => setShowTextEditor(!showTextEditor)}
                className="flex items-center space-x-1 text-primary hover:text-blue-700"
              >
                <Type className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
            
            {showTextEditor && (
              <div className="space-y-3">
                <textarea
                  value={textOverlay}
                  onChange={(e) => setTextOverlay(e.target.value)}
                  placeholder="Add text overlay..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  rows="3"
                />
                <div className="text-xs text-gray-600">
                  Text will appear at the bottom of your clip
                </div>
              </div>
            )}
            
            {textOverlay && !showTextEditor && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="text-sm">{textOverlay}</div>
              </div>
            )}
          </div>

          {/* Video Info */}
          <div className="card">
            <h3 className="font-semibold mb-3">Video Info</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Duration:</span>
                <span>{Math.round(duration)}s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="capitalize">{video.processedStatus}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Upload:</span>
                <span>{new Date(video.uploadTimestamp).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClipEditor