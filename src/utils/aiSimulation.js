// Simulate AI processing for video analysis
export async function simulateVideoProcessing(video, dispatch) {
  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 3000))

  // Generate fake transcription
  const sampleTranscriptions = [
    "Welcome to our presentation today. Let's dive into the key topics we'll be covering.",
    "This is an exciting moment as we reveal our latest innovations and breakthroughs.",
    "Thank you all for joining us. We have some amazing content to share with you.",
    "Let's explore the fascinating world of technology and its impact on our daily lives.",
    "Today we're going to discuss strategies that will transform your business approach.",
  ]

  // Generate fake scene tags based on common video content
  const possibleTags = [
    'introduction', 'highlight', 'action', 'dialogue', 'conclusion',
    'presentation', 'demo', 'interview', 'tutorial', 'celebration',
    'announcement', 'discussion', 'explanation', 'showcase', 'summary'
  ]

  const sceneTags = []
  const numTags = Math.floor(Math.random() * 5) + 2 // 2-6 tags
  for (let i = 0; i < numTags; i++) {
    const randomTag = possibleTags[Math.floor(Math.random() * possibleTags.length)]
    if (!sceneTags.includes(randomTag)) {
      sceneTags.push(randomTag)
    }
  }

  // Generate fake people tags
  const possiblePeople = ['Speaker 1', 'Speaker 2', 'Presenter', 'Host', 'Guest']
  const peopleTags = possiblePeople.slice(0, Math.floor(Math.random() * 3) + 1)

  // Update video with processed data
  const updatedVideo = {
    ...video,
    processedStatus: 'completed',
    transcription: sampleTranscriptions[Math.floor(Math.random() * sampleTranscriptions.length)],
    sceneTags,
    peopleTags,
  }

  dispatch({ type: 'UPDATE_VIDEO', payload: updatedVideo })

  // Auto-generate some sample clips
  setTimeout(() => {
    generateSampleClips(video.videoId, video.duration, sceneTags, dispatch)
  }, 1000)
}

function generateSampleClips(videoId, duration, sceneTags, dispatch) {
  // Generate 2-3 sample clips based on scene tags
  const numClips = Math.min(sceneTags.length, 3)
  
  for (let i = 0; i < numClips; i++) {
    const startTime = (duration / (numClips + 1)) * (i + 1) - 7.5 // Center around segments
    const endTime = Math.min(startTime + 15, duration) // 15-second clips
    
    const clip = {
      clipId: `${videoId}-clip-${i + 1}`,
      videoId,
      startTime: Math.max(0, startTime),
      endTime,
      customTextOverlay: `${sceneTags[i]} moment`,
      creationTimestamp: new Date().toISOString(),
      outputUrl: `clip-${videoId}-${i + 1}`,
    }

    dispatch({ type: 'ADD_CLIP', payload: clip })
  }
}

// Simulate scene detection at specific timestamps
export function detectScenesInVideo(duration) {
  const scenes = []
  const numScenes = Math.floor(duration / 10) // Roughly one scene every 10 seconds
  
  for (let i = 0; i < numScenes; i++) {
    scenes.push({
      timestamp: i * 10,
      confidence: 0.7 + Math.random() * 0.3,
      type: ['action', 'dialogue', 'transition', 'highlight'][Math.floor(Math.random() * 4)],
    })
  }
  
  return scenes
}