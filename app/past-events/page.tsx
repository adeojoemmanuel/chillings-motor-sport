'use client'

import { useState } from 'react'

// Sample past events data
const pastEvents = [
  {
    id: 1,
    name: 'Spring Drift Championship 2024',
    date: '2024-04-20',
    location: 'Tokyo International Circuit',
    description: 'An incredible championship event featuring our best drivers competing for the title.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
    ],
    videos: [
      { title: 'Championship Highlights', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
      { title: 'Best Drifts Compilation', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    ],
    winner: 'Alex Chen',
  },
  {
    id: 2,
    name: 'Winter Drift Showcase 2023',
    date: '2023-12-15',
    location: 'Mountain Pass Raceway',
    description: 'A spectacular winter event with amazing performances in challenging conditions.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
    ],
    videos: [
      { title: 'Winter Drift Highlights', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    ],
    winner: 'Sarah Johnson',
  },
  {
    id: 3,
    name: 'Summer Stunt Festival 2023',
    date: '2023-08-10',
    location: 'Coastal Speedway',
    description: 'A full-day festival celebrating stunt driving with competitions and showcases.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
    ],
    videos: [
      { title: 'Festival Highlights', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
      { title: 'Stunt Compilation', url: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    ],
    winner: 'Mike Rodriguez',
  },
]

export default function PastEvents() {
  const [selectedEvent, setSelectedEvent] = useState<typeof pastEvents[0] | null>(null)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-white mb-4 text-center animate-fade-in-down">
          <span className="gradient-text">Past Events</span>
        </h1>
        <p className="text-xl text-gray-300 mb-12 text-center max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Relive the excitement of our previous motorsport events. Click on any event to see photos and videos.
        </p>

        {selectedImage ? (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 text-white text-4xl hover:text-primary-400 transition-all duration-300 transform hover:scale-125 bg-gray-800/80 rounded-full w-12 h-12 flex items-center justify-center"
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Event photo"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scale-in"
            />
          </div>
        ) : null}

        {selectedEvent ? (
          <div className="mb-8 animate-scale-in">
            <button
              onClick={() => setSelectedEvent(null)}
              className="text-white hover:text-primary-400 mb-6 flex items-center gap-2 transition-all duration-300 hover:gap-3 group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Events List
            </button>
            
            <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 max-w-6xl mx-auto shadow-2xl border border-gray-700/50">
              <h2 className="text-4xl font-bold text-white mb-4">{selectedEvent.name}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div>
                  <p className="text-gray-400 mb-2">Date</p>
                  <p className="text-white text-xl font-semibold">{formatDate(selectedEvent.date)}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-2">Location</p>
                  <p className="text-white text-xl font-semibold">{selectedEvent.location}</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-2">Winner</p>
                  <p className="text-white text-xl font-semibold text-primary-400">{selectedEvent.winner}</p>
                </div>
              </div>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">{selectedEvent.description}</p>

              {/* Images Section */}
              {selectedEvent.images.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4 gradient-text">Event Photos</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {selectedEvent.images.map((image, index) => (
                      <div
                        key={index}
                        className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group animate-fade-in-up"
                        style={{ animationDelay: `${index * 0.1}s` }}
                        onClick={() => setSelectedImage(image)}
                      >
                        <img
                          src={image}
                          alt={`Event photo ${index + 1}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                          <span className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                            Click to enlarge
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Videos Section */}
              {selectedEvent.videos.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4 gradient-text">Event Videos</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedEvent.videos.map((video, index) => (
                      <div key={index} className="bg-gray-900/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-700/50 animate-fade-in-up" style={{ animationDelay: `${index * 0.15}s` }}>
                        <h4 className="text-xl font-semibold text-white mb-4">{video.title}</h4>
                        <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                          <iframe
                            src={video.url}
                            title={video.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <div
                key={event.id}
                className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2 border border-gray-700/50 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="mb-4">
                  <span className="bg-gray-700/80 text-gray-300 px-3 py-1 rounded-full text-sm font-semibold">
                    {formatDate(event.date)}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{event.name}</h3>
                <p className="text-gray-400 mb-4 flex items-center gap-2">
                  <span className="text-primary-400">📍</span> {event.location}
                </p>
                <p className="text-gray-300 mb-4 line-clamp-3">{event.description}</p>
                <div className="flex justify-between items-center mb-2 pt-4 border-t border-gray-700/50">
                  <span className="text-gray-400 text-sm">Winner: <span className="text-primary-400 font-semibold">{event.winner}</span></span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1">
                    <span className="text-primary-400">📷</span> {event.images.length} Photos
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="text-primary-400">🎥</span> {event.videos.length} Videos
                  </span>
                </div>
                <button className="w-full text-primary-400 hover:text-primary-300 font-semibold text-center flex items-center justify-center gap-2 group-hover:gap-3 transition-all">
                  View Event Details <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

