# StudyNook - Library Study Room Booking

Live Site URL: Add your deployed Vercel URL here before final submission.

StudyNook is a responsive React/Vite single-page application for browsing, listing, and booking private library study rooms.

## Features

- Responsive public and private layouts with Home, Rooms, Add Room, My Listings, My Bookings, Login, Register, Details, and 404 pages.
- Room browsing with search by name, amenity chips, max-rate filtering, equal-height cards, and latest-room showcase.
- HTTP-only cookie authentication flow with protected routes that survive reloads when the backend cookie is valid.
- Owner dashboard for creating, editing, and deleting only the rooms owned by the logged-in user.
- Booking modal with future-date validation, hourly time slots, live total cost, and toast notifications instead of browser alerts.
- Dark and light theme toggle persisted in localStorage.
- Dynamic browser tab titles for route-specific pages.

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Run the server separately from the `studynook-server` folder. The default client expects the API at `http://localhost:5000/api`.

## Demo Login

After running the server seed script, use:

- Email: `owner@studynook.app`
- Password: `DemoPass1`

## Deployment Notes

- Deploy this Vite client on Vercel or Netlify.
- Set `VITE_API_BASE_URL` to your deployed server API URL ending in `/api`.
- Configure SPA fallback rewrites so page reloads work from routes such as `/rooms/:id` and `/my-bookings`.
