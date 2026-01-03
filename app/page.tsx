'use client'

import { useState } from 'react'

// Sample video data - Motorsport content videos only
// IMPORTANT: Replace these placeholder video IDs with your actual motorsport/drift/car stunt YouTube video IDs
// To get a video ID: Copy the ID from your YouTube URL (youtube.com/watch?v=VIDEO_ID_HERE)
// Each video below uses a DIFFERENT video ID - make sure all are unique motorsport-related content
// Example: If your video URL is youtube.com/watch?v=ABC123xyz, use 'ABC123xyz' as the video ID
const sampleVideos = [
  {
    id: 1,
    title: 'Epic Drift Session - Tokyo Streets',
    videoUrl: 'https://www.youtube.com/embed/7wtfhZwyrcc',
    thumbnail: 'https://img.youtube.com/vi/7wtfhZwyrcc/maxresdefault.jpg',
    driver: 'Alex Chen',
    description: 'Amazing drift performance through the streets of Tokyo',
  },
  {
    id: 2,
    title: '360 Spin Stunt Compilation',
    videoUrl: 'https://www.youtube.com/embed/hImzpgShh6M',
    thumbnail: 'https://img.youtube.com/vi/hImzpgShh6M/maxresdefault.jpg',
    driver: 'Sarah Johnson',
    description: 'Incredible 360-degree spins and precision driving',
  },
  {
    id: 3,
    title: 'Night Drift Championship',
    videoUrl: 'https://www.youtube.com/embed/WUO-lPubXeI',
    thumbnail: 'https://img.youtube.com/vi/WUO-lPubXeI/maxresdefault.jpg',
    driver: 'Mike Rodriguez',
    description: 'Championship-winning drift performance under the lights',
  },
  {
    id: 4,
    title: 'J-Turn Masterclass',
    videoUrl: 'https://www.youtube.com/embed/4jGRyEa2jhE',
    thumbnail: 'https://img.youtube.com/vi/4jGRyEa2jhE/maxresdefault.jpg',
    driver: 'Emma Wilson',
    description: 'Perfect J-turns and reverse entries',
  },
  {
    id: 5,
    title: 'Burnout Showcase',
    videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
    thumbnail: 'https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg',
    driver: 'James Taylor',
    description: 'Intense burnout session with smoke and style',
  },
  {
    id: 6,
    title: 'Tandem Drift Battle',
    videoUrl: 'https://www.youtube.com/embed/Imbiz5RuyiM',
    thumbnail: 'https://img.youtube.com/vi/Imbiz5RuyiM/maxresdefault.jpg',
    driver: 'Team Chilling',
    description: 'Synchronized tandem drifting at its finest',
  },
]

export default function Home() {
  const [selectedVideo, setSelectedVideo] = useState<typeof sampleVideos[0] | null>(null)

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="container mx-auto relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-down">
            <span className="gradient-text">Chilling Motorsport</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Experience the thrill of car stunts and drift performances from our world-class drivers
          </p>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-white mb-8 text-center animate-fade-in-up">
          <span className="gradient-text">Featured Stunts & Drifts</span>
        </h2>
        
        {selectedVideo ? (
          <div className="mb-8 animate-scale-in">
            <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 mb-4 shadow-2xl border border-gray-700/50">
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-white hover:text-primary-400 mb-4 flex items-center gap-2 transition-all duration-300 hover:gap-3 group"
              >
                <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Gallery
              </button>
              <div className="aspect-video w-full rounded-lg overflow-hidden mb-4 shadow-2xl">
                <iframe
                  src={selectedVideo.videoUrl}
                  title={selectedVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{selectedVideo.title}</h3>
              <p className="text-gray-400 mb-2">Driver: <span className="text-primary-400 font-semibold">{selectedVideo.driver}</span></p>
              <p className="text-gray-300">{selectedVideo.description}</p>
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sampleVideos.map((video, index) => (
            <div
              key={video.id}
              className="bg-gray-800/90 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2 border border-gray-700/50 group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedVideo(video)}
            >
              <div className="relative aspect-video overflow-hidden bg-gray-700">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback to hqdefault if maxresdefault fails
                    const target = e.target as HTMLImageElement;
                    if (target.src.includes('maxresdefault')) {
                      target.src = target.src.replace('maxresdefault', 'hqdefault');
                    } else if (target.src.includes('hqdefault')) {
                      target.src = target.src.replace('hqdefault', 'mqdefault');
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-5xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
                    <div className="bg-primary-500/80 rounded-full p-4 backdrop-blur-sm">
                      ▶
                    </div>
                  </div>
                </div>
                <div className="absolute top-3 right-3 bg-primary-600/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Watch
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">{video.title}</h3>
                <p className="text-gray-400 text-sm mb-2">Driver: <span className="text-primary-400 font-semibold">{video.driver}</span></p>
                <p className="text-gray-300 text-sm line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

