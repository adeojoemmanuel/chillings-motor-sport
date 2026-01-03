'use client'

import { useState } from 'react'

// Sample upcoming events data
const upcomingEvents = [
  {
    id: 1,
    name: 'Summer Drift Championship 2024',
    date: '2024-07-15',
    location: 'Tokyo International Circuit',
    description: 'Join us for the biggest drift championship of the summer. Watch our drivers compete for the championship title with amazing stunts and precision driving.',
    category: 'Championship',
    entryFee: '$50',
    registrationLink: '#',
  },
  {
    id: 2,
    name: 'Night Drift Showdown',
    date: '2024-08-20',
    location: 'Mountain Pass Raceway',
    description: 'Experience the thrill of night drifting under the stars. This event features tandem battles, solo runs, and a special freestyle session.',
    category: 'Showcase',
    entryFee: 'Free',
    registrationLink: '#',
  },
  {
    id: 3,
    name: 'Stunt Driving Workshop',
    date: '2024-09-10',
    location: 'Chilling Motorsport Training Center',
    description: 'Learn from the pros! Our drivers will teach advanced techniques including J-turns, 360 spins, and precision parking. Limited spots available.',
    category: 'Workshop',
    entryFee: '$150',
    registrationLink: '#',
  },
  {
    id: 4,
    name: 'Autumn Drift Festival',
    date: '2024-10-05',
    location: 'Coastal Speedway',
    description: 'A full-day festival celebrating drift culture with competitions, car shows, food vendors, and live music. Family-friendly event.',
    category: 'Festival',
    entryFee: '$25',
    registrationLink: '#',
  },
]

export default function UpcomingEvents() {
  const [selectedEvent, setSelectedEvent] = useState<typeof upcomingEvents[0] | null>(null)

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
          <span className="gradient-text">Upcoming Events</span>
        </h1>
        <p className="text-xl text-gray-300 mb-12 text-center max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Don't miss out on these exciting motorsport events. Join us for thrilling competitions and showcases.
        </p>

        {selectedEvent ? (
          <div className="mb-8 bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto shadow-2xl border border-gray-700/50 animate-scale-in">
            <button
              onClick={() => setSelectedEvent(null)}
              className="text-white hover:text-primary-400 mb-6 flex items-center gap-2 transition-all duration-300 hover:gap-3 group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Events List
            </button>
            <h2 className="text-4xl font-bold text-white mb-4">{selectedEvent.name}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-gray-400 mb-2">Date</p>
                <p className="text-white text-xl font-semibold">{formatDate(selectedEvent.date)}</p>
              </div>
              <div>
                <p className="text-gray-400 mb-2">Location</p>
                <p className="text-white text-xl font-semibold">{selectedEvent.location}</p>
              </div>
              <div>
                <p className="text-gray-400 mb-2">Category</p>
                <p className="text-white text-xl font-semibold">{selectedEvent.category}</p>
              </div>
              <div>
                <p className="text-gray-400 mb-2">Entry Fee</p>
                <p className="text-white text-xl font-semibold">{selectedEvent.entryFee}</p>
              </div>
            </div>
            <div className="mb-6">
              <p className="text-gray-400 mb-2">Description</p>
              <p className="text-gray-300 text-lg leading-relaxed">{selectedEvent.description}</p>
            </div>
            <a
              href={selectedEvent.registrationLink}
              className="inline-block bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Register Now
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={event.id}
                className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105 hover:-translate-y-2 border border-gray-700/50 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-gradient-to-r from-primary-600 to-primary-500 text-white px-4 py-1.5 rounded-full text-sm font-semibold shadow-lg">
                    {event.category}
                  </span>
                  <span className="text-gray-400 text-sm font-medium">{formatDate(event.date)}</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">{event.name}</h3>
                <p className="text-gray-400 mb-4 flex items-center gap-2">
                  <span className="text-primary-400">📍</span> {event.location}
                </p>
                <p className="text-gray-300 mb-4 line-clamp-3">{event.description}</p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-700/50">
                  <span className="text-primary-400 font-bold text-lg">{event.entryFee}</span>
                  <button className="text-primary-400 hover:text-primary-300 font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                    View Details <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

