'use client'

import { useState } from 'react'

// Sample video data - in a real app, this would come from a database
const sampleVideos = [
  {
    id: 1,
    title: 'Epic Drift Session - Tokyo Streets',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    driver: 'Alex Chen',
    description: 'Amazing drift performance through the streets of Tokyo',
  },
  {
    id: 2,
    title: '360 Spin Stunt Compilation',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    driver: 'Sarah Johnson',
    description: 'Incredible 360-degree spins and precision driving',
  },
  {
    id: 3,
    title: 'Night Drift Championship',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    driver: 'Mike Rodriguez',
    description: 'Championship-winning drift performance under the lights',
  },
  {
    id: 4,
    title: 'J-Turn Masterclass',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    driver: 'Emma Wilson',
    description: 'Perfect J-turns and reverse entries',
  },
  {
    id: 5,
    title: 'Burnout Showcase',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    driver: 'James Taylor',
    description: 'Intense burnout session with smoke and style',
  },
  {
    id: 6,
    title: 'Tandem Drift Battle',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    driver: 'Team Chilling',
    description: 'Synchronized tandem drifting at its finest',
  },
]

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<typeof sampleVideos[0] | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="container mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Chilling Motorsport
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Experience the thrill of car stunts and drift performances from our world-class drivers
          </p>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-white mb-8 text-center">
          Featured Stunts & Drifts
        </h2>
        
        {selectedVideo ? (
          <div className="mb-8">
            <div className="bg-gray-800 rounded-lg p-4 mb-4">
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-white hover:text-primary-400 mb-4 flex items-center gap-2"
              >
                ← Back to Gallery
              </button>
              <div className="aspect-video w-full rounded-lg overflow-hidden mb-4">
                <iframe
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{selectedVideo.title}</h3>
              <p className="text-gray-400 mb-2">Driver: <span className="text-primary-400">{selectedVideo.driver}</span></p>
              <p className="text-gray-300">{selectedVideo.description}</p>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleVideos.map((video) => (
            <div
              key={video.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer transform hover:scale-105"
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition flex items-center justify-center">
                  <div className="text-white text-4xl opacity-0 hover:opacity-100 transition">
                    ▶
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-white mb-2">{video.title}</h3>
                <p className="text-gray-400 text-sm mb-2">Driver: <span className="text-primary-400">{video.driver}</span></p>
                <p className="text-gray-300 text-sm line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

