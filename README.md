# Hotel Booking Confirmation - Frontend Mentor

A responsive guest portal for Maison Soleil, a small guesthouse in Cassis, built with Vue 3. It started from the single-page Frontend Mentor challenge and was extended into a multi-page app with routing, shared state, a live weather widget and a guest–host chat. Built by hand without AI as a way to get back to the roots of programming, with AI used only afterwards for a final review.

## Challenge Overview

The original [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/hotel-booking-confirmation-page) is a single static page ("Your stay"): build a hotel booking confirmation page and get it looking as close to the design as possible. The page pairs a branded sidebar with a stack of overlapping cards (a printed-style receipt, a warm note from the host, and a row of arrival, Wi-Fi and breakfast details), with users able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Open and close the navigation menu on smaller screens

This project goes well beyond that brief: every entry in the sidebar is a working page, with its own components and interactions.

## Portfolio Project

This project also serves as a portfolio demonstration showcasing:
- **Frontend Development**: Vue 3 with the Composition API (`<script setup>`) and reusable, prop-driven components
- **Routing**: Vue Router with five views, an active-link state and a catch-all redirect
- **State Management**: Pinia store for the chat messages and the unread-notifications count
- **API Integration**: Live daily forecast for Cassis from the Open-Meteo API, with a fallback when it's unavailable
- **Responsive Design**: Mobile-first SCSS with a collapsible menu on smaller screens and a fixed sidebar on desktop
- **Data-Driven Views**: All page content lives in plain JS data files, separate from the components that render it

## Features

### Your Stay
- Booking receipt with stay dates and price breakdown
- Receipt and host-note cards that fan out on hover (desktop)
- Arrival, Wi-Fi and breakfast cards, with alternating image layouts on desktop

### The House
- Image carousel with arrows, dots and left/right arrow-key navigation
- House-manual quick facts
- Tabbed "Practicalities" cards (keys, parking, laundry)

### Around Town
- Draggable map of a suggested walk, with a timeline of its stops
- Cards for the local market, the calanques and dinner

### Breakfast
- Breakfast carousel and "good to know" list
- "Leave a note" modal that closes with the close button, Cancel, Escape or a click outside

### Messages
- Chat with the host, kept in a Pinia store
- Automatic reply from the host a few seconds after you write
- Unread badge in the sidebar and a toast when a reply arrives while you're on another page

### UI & Responsiveness
- Sidebar navigation that collapses into a toggleable menu on smaller screens
- "Today in Cassis" weather widget whose color and icon change with the forecast
- Toast feedback for actions (print receipt, add to calendar, download manual, open in Maps, send note)
- Hover and focus states for interactive elements
- Keyboard-friendly controls (including arrow keys on the carousels), labelled buttons and screen-reader announcements for toasts

## Built With

- **Vue 3** - Progressive JavaScript framework
- **Vue Router 4** - Routing between the five views
- **Pinia 3** - State management for Vue
- **Sass (SCSS)** - Styling, with shared color variables and typography mixins
- **Axios** - HTTP client for the Open-Meteo API
- **Vite** - Fast build tool and development server

## Getting Started

### Prerequisites

- Node.js (v20.19 or higher, or v22.12 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository and navigate to the project directory
2. Install dependencies: `npm install`
3. Start the development server: `npm run serve`

## Key Implementation Details

- **Weather Widget**: Maps Open-Meteo's WMO weather codes to a description, icon and background color, and wind speed to a Beaufort-style description
- **Chat & Notifications**: A watcher in `App.vue` counts new host messages and shows a toast, unless the Messages page is already open
- **Shared Toasts**: A single `ToastGeneric` component teleported into shared targets in `App.vue`, keyed so a repeated action restarts the toast
- **Draggable Map**: Pointer events with pointer capture, clamped to the image edges and re-clamped when the window resizes
- **SVG Handling**: `vite-svg-loader` to use SVG icons either as image URLs or as inline components that can be styled with CSS

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes as part of the Frontend Mentor challenge.

## Author

- Website - [franciscocristina.com](https://franciscocristina.com)
- LinkedIn - [francisco-cristina](https://www.linkedin.com/in/francisco-cristina)
- GitHub - [@gumballoon](https://github.com/gumballoon)
- Frontend Mentor - [@gumballoon](https://www.frontendmentor.io/profile/gumballoon)
- CSS Battle - [@gumballoon](https://cssbattle.dev/player/gumballoon)

## Acknowledgments

- Frontend Mentor for the design and challenge
- Vue.js team for the progressive JavaScript framework
- Open-Meteo for the free weather API
