import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    email: 'demo@clipcanvas.com',
    subscriptionTier: 'free',
    storageQuota: 1000, // MB
    processedMinutes: 0,
    maxProcessedMinutes: 10, // per month for free tier
  },
  videos: [],
  clips: [],
  processing: [],
  showSubscriptionModal: false,
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_VIDEO':
      return {
        ...state,
        videos: [...state.videos, action.payload],
      }
    
    case 'UPDATE_VIDEO':
      return {
        ...state,
        videos: state.videos.map(video =>
          video.videoId === action.payload.videoId
            ? { ...video, ...action.payload }
            : video
        ),
      }
    
    case 'DELETE_VIDEO':
      return {
        ...state,
        videos: state.videos.filter(video => video.videoId !== action.payload),
        clips: state.clips.filter(clip => clip.videoId !== action.payload),
      }
    
    case 'ADD_CLIP':
      return {
        ...state,
        clips: [...state.clips, action.payload],
      }
    
    case 'UPDATE_CLIP':
      return {
        ...state,
        clips: state.clips.map(clip =>
          clip.clipId === action.payload.clipId
            ? { ...clip, ...action.payload }
            : clip
        ),
      }
    
    case 'DELETE_CLIP':
      return {
        ...state,
        clips: state.clips.filter(clip => clip.clipId !== action.payload),
      }
    
    case 'SET_PROCESSING':
      return {
        ...state,
        processing: action.payload,
      }
    
    case 'SHOW_SUBSCRIPTION_MODAL':
      return {
        ...state,
        showSubscriptionModal: true,
      }
    
    case 'HIDE_SUBSCRIPTION_MODAL':
      return {
        ...state,
        showSubscriptionModal: false,
      }
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: { ...state.user, ...action.payload },
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedVideos = localStorage.getItem('clipcanvas-videos')
    const savedClips = localStorage.getItem('clipcanvas-clips')
    
    if (savedVideos) {
      const videos = JSON.parse(savedVideos)
      videos.forEach(video => {
        dispatch({ type: 'ADD_VIDEO', payload: video })
      })
    }
    
    if (savedClips) {
      const clips = JSON.parse(savedClips)
      clips.forEach(clip => {
        dispatch({ type: 'ADD_CLIP', payload: clip })
      })
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('clipcanvas-videos', JSON.stringify(state.videos))
  }, [state.videos])

  useEffect(() => {
    localStorage.setItem('clipcanvas-clips', JSON.stringify(state.clips))
  }, [state.clips])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}