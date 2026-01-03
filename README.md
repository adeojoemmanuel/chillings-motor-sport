# Chilling Motorsport Website

A modern, responsive website for Chilling Motorsport featuring car stunts, drift videos, event listings, and content submission.

## Features

- **Homepage**: Video gallery showcasing car stunts and drift performances from drivers
- **Upcoming Events**: List of upcoming motorsport events with detailed information
- **Past Events**: Archive of previous events with photos and videos
- **Submit Content**: Form for users to submit video/image links from events

## Tech Stack

- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
chillingmotorsport/
├── app/
│   ├── page.tsx              # Homepage with video gallery
│   ├── upcoming-events/      # Upcoming events page
│   ├── past-events/          # Past events archive
│   ├── submit/               # Content submission page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   └── Navigation.tsx        # Navigation component
└── package.json
```

## Customization

### Adding Real Videos

Replace the sample video URLs in `app/page.tsx` with your actual YouTube video IDs or embed URLs.

### Adding Events

Update the event data in:
- `app/upcoming-events/page.tsx` for upcoming events
- `app/past-events/page.tsx` for past events

### Backend Integration

The submission form currently logs to console. To integrate with a backend:

1. Create an API route in `app/api/submit/route.ts`
2. Update the form submission handler in `app/submit/page.tsx`

## License

MIT

