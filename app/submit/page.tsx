'use client'

import { useState } from 'react'

export default function Submit() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventName: '',
    link: '',
    description: '',
    contentType: 'video', // 'video' or 'image'
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would send the data to a backend API
    console.log('Submission:', formData)
    setSubmitted(true)
    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        eventName: '',
        link: '',
        description: '',
        contentType: 'video',
      })
    }, 3000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <h1 className="text-5xl font-bold text-white mb-4 text-center animate-fade-in-down">
          <span className="gradient-text">Submit Content</span>
        </h1>
        <p className="text-xl text-gray-300 mb-12 text-center animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Share your photos and videos from our events! Simply provide a link to where your content is hosted (YouTube, Google Drive, Imgur, etc.), and our admin team will review it.
        </p>

        {submitted ? (
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white rounded-xl p-8 text-center shadow-2xl animate-scale-in border border-green-400/50">
            <div className="text-6xl mb-4 animate-bounce-slow">✓</div>
            <h2 className="text-3xl font-bold mb-2">Thank You!</h2>
            <p className="text-lg">Your submission has been received. Our admin team will review it and add it to the website if approved.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-gray-800/90 backdrop-blur-sm rounded-xl p-8 shadow-2xl border border-gray-700/50 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="mb-6">
              <label htmlFor="name" className="block text-white font-semibold mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/80 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-gray-700 transition-all duration-300 border border-gray-600/50 focus:border-primary-500"
                placeholder="Enter your name"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="email" className="block text-white font-semibold mb-2">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/80 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-gray-700 transition-all duration-300 border border-gray-600/50 focus:border-primary-500"
                placeholder="your.email@example.com"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="eventName" className="block text-white font-semibold mb-2">
                Event Name *
              </label>
              <input
                type="text"
                id="eventName"
                name="eventName"
                required
                value={formData.eventName}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/80 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-gray-700 transition-all duration-300 border border-gray-600/50 focus:border-primary-500"
                placeholder="Which event is this content from?"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="contentType" className="block text-white font-semibold mb-2">
                Content Type *
              </label>
              <select
                id="contentType"
                name="contentType"
                required
                value={formData.contentType}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/80 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-gray-700 transition-all duration-300 border border-gray-600/50 focus:border-primary-500"
              >
                <option value="video">Video</option>
                <option value="image">Image</option>
              </select>
            </div>

            <div className="mb-6">
              <label htmlFor="link" className="block text-white font-semibold mb-2">
                Content Link * <span className="text-sm text-gray-400 font-normal">(YouTube, Google Drive, Imgur, etc.)</span>
              </label>
              <input
                type="url"
                id="link"
                name="link"
                required
                value={formData.link}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/80 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-gray-700 transition-all duration-300 border border-gray-600/50 focus:border-primary-500"
                placeholder="https://youtube.com/watch?v=... or https://drive.google.com/..."
              />
              <p className="text-gray-400 text-sm mt-2">
                Make sure the link is publicly accessible or set to "Anyone with the link can view"
              </p>
            </div>

            <div className="mb-6">
              <label htmlFor="description" className="block text-white font-semibold mb-2">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={4}
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-700/80 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-gray-700 transition-all duration-300 border border-gray-600/50 focus:border-primary-500 resize-none"
                placeholder="Tell us about this content (optional)"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 text-lg transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Submit Content
            </button>
          </form>
        )}

        <div className="mt-8 bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-700/50 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <h3 className="text-xl font-bold text-white mb-4 gradient-text">Supported Platforms</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-300">
            {[
              { icon: '📺', name: 'YouTube' },
              { icon: '☁️', name: 'Google Drive' },
              { icon: '🖼️', name: 'Imgur' },
              { icon: '📷', name: 'Others' },
            ].map((platform, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-lg hover:bg-gray-700/50 transition-all duration-300 transform hover:scale-110 cursor-default group"
              >
                <div className="text-4xl mb-2 group-hover:scale-125 transition-transform duration-300">{platform.icon}</div>
                <p className="text-sm font-medium group-hover:text-primary-400 transition-colors">{platform.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

