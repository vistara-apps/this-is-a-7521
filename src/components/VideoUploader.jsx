import React, { useState, useRef } from 'react'
import { Upload, Video, X, CheckCircle } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import { simulateVideoProcessing } from '../utils/aiSimulation'

function VideoUploader() {
  const { dispatch } = useApp()
  const [isDragging, setIsDragging] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef(null)

  const handleFileSelect = (files) => {
    const file = files[0]
    if (file && file.type.startsWith('video/')) {
      uploadVideo(file)
    }
  }

  const uploadVideo = async (file) => {
    setIsUploading(true)
    setUploadProgress(0)

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + Math.random() * 20
      })
    }, 200)

    try {
      // Create video object URL for preview
      const videoUrl = URL.createObjectURL(file)
      
      // Get video duration
      const duration = await getVideoDuration(videoUrl)
      
      const videoId = Date.now().toString()
      const video = {
        videoId,
        userId: 'demo-user',
        fileName: file.name,
        uploadTimestamp: new Date().toISOString(),
        duration,
        fileSize: file.size,
        videoUrl, // In real app, this would be cloud storage URL
        processedStatus: 'processing',
        transcription: '',
        sceneTags: [],
        peopleTags: [],
      }

      // Add video to state
      dispatch({ type: 'ADD_VIDEO', payload: video })

      // Start AI processing simulation
      setTimeout(async () => {
        await simulateVideoProcessing(video, dispatch)
        setIsUploading(false)
        setUploadProgress(0)
      }, 2000)

    } catch (error) {
      console.error('Upload failed:', error)
      setIsUploading(false)
      setUploadProgress(0)
    }
  }

  const getVideoDuration = (videoUrl) => {
    return new Promise((resolve) => {
      const video = document.createElement('video')
      video.preload = 'metadata'
      video.onloadedmetadata = () => {
        resolve(video.duration)
      }
      video.src = videoUrl
    })
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    handleFileSelect(files)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  return (
    <div className="card">
      <h3 className="text-2xl font-semibold mb-4">Upload Video</h3>
      
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragging
            ? 'border-primary bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {isUploading ? (
          <div className="space-y-4">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
              <Video className="w-8 h-8 text-white" />
            </div>
            <div>
              <div className="text-lg font-medium mb-2">Uploading...</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
              <div className="text-sm text-gray-600 mt-2">
                {Math.round(uploadProgress)}% complete
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Upload className="w-8 h-8 text-gray-600" />
            </div>
            <div>
              <div className="text-lg font-medium mb-2">
                Drop your video here or click to browse
              </div>
              <div className="text-sm text-gray-600">
                Supports MP4, MOV, AVI files up to 500MB
              </div>
            </div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-primary"
            >
              Choose File
            </button>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={(e) => handleFileSelect(e.target.files)}
        className="hidden"
      />
    </div>
  )
}

export default VideoUploader