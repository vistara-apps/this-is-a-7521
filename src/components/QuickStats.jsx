import React from 'react'
import { useApp } from '../contexts/AppContext'
import { Video, Scissors, Clock, HardDrive } from 'lucide-react'

function QuickStats() {
  const { state } = useApp()
  
  const totalVideos = state.videos.length
  const totalClips = state.clips.length
  const processedMinutes = state.user.processedMinutes
  const storageUsed = Math.round(
    state.videos.reduce((total, video) => total + (video.fileSize || 0), 0) / (1024 * 1024)
  )

  const stats = [
    {
      icon: Video,
      label: 'Videos',
      value: totalVideos,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      icon: Scissors,
      label: 'Clips Created',
      value: totalClips,
      color: 'text-green-600',
      bg: 'bg-green-100',
    },
    {
      icon: Clock,
      label: 'Minutes Processed',
      value: `${processedMinutes}/${state.user.maxProcessedMinutes}`,
      color: 'text-orange-600',
      bg: 'bg-orange-100',
    },
    {
      icon: HardDrive,
      label: 'Storage Used',
      value: `${storageUsed}MB`,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map(({ icon: Icon, label, value, color, bg }) => (
        <div key={label} className="card">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 ${bg} rounded-lg flex items-center justify-center`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{value}</div>
              <div className="text-sm text-gray-600">{label}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default QuickStats