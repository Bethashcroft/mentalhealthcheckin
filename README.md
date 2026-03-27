# Mental Health Check-In

A calming, private mood tracking app built with React + TypeScript. Log your mood daily, add optional notes, and visualise your emotional patterns over time.

**No sign-up. No backend. Your data stays on your device.**

🔗 [Live Demo](https://mentalhealthcheckin.netlify.app)

## Features

- **Mood Logging** — Pick from 5 emoji-based mood levels with an optional note
- **Today's Summary** — See your average mood and individual check-ins for the day
- **Mood Trends Chart** — Visualise daily average mood over 7, 14, or 30 days
- **History** — Browse past entries with pagination and delete individual records
- **Data Export** — Download your mood history as a readable .txt journal
- **Clear Data** — Wipe all data with a confirmation step
- **Dark Mode** — Toggle between light and dark themes (preference saved)
- **Support Resources** — UK mental health helplines with clickable phone numbers
- **Fully Private** — All data stored in localStorage, nothing leaves your browser

## Tech Stack

- **React 18** with functional components and hooks
- **TypeScript** for type safety
- **Vite** for fast development and optimised builds
- **Recharts** for mood trend visualisation
- **CSS** with responsive design and dark mode support

## What I Learned

This project was built step by step as a React/TypeScript learning exercise. Key concepts covered:

- Custom generic hooks (`useLocalStorage<T>`)
- State management with `useState` and `useEffect`
- Props and one-way data flow
- Controlled components for form inputs
- List rendering with `.map()` and keys
- Array immutability (spread, filter, slice, reduce)
- Third-party library integration (Recharts)
- Conditional rendering patterns
- Responsive design with CSS media queries
- Programmatic file downloads via Blob API

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
