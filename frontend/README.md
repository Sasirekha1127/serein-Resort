# Serein Resort — Guest Room Booking Application

A **frontend-only** guest room booking application for a fictional resort,
"Serein Resort & Spa." Built with React.js, Vite, React Router, Tailwind
CSS, Framer Motion, Axios (structural), and Context API.

> ⚠️ There is no backend, database, or real authentication here. All data
> comes from local mock JSON files in `src/data`. Logging in, registering,
> booking, and every admin action simulate a real flow entirely in the
> browser (React state + localStorage for session persistence).

## Getting Started

```bash
npm install
npm run dev       # start the dev server
npm run build      # production build
npm run preview    # preview the production build
```

## Tech Stack

- **React + Vite** — app shell and build tooling
- **React Router DOM** — client-side routing (user + admin modules)
- **Tailwind CSS v4** — utility-first styling, custom design tokens in
  `src/styles/index.css`
- **Framer Motion** — page transitions, scroll reveals, hover/tap
  micro-interactions, modals, sidebar animation
- **Axios** — pre-configured instance in `src/services/api.js` (not wired
  to a live endpoint, since this is frontend-only)
- **Context API** — `AuthContext`, `BookingContext`, `ToastContext`

## Project Structure

```
frontend/
├── src/
│   ├── components/      # Shared UI: Navbar, Footer, Button, Modal, etc.
│   ├── context/          # AuthContext, BookingContext, ToastContext
│   ├── data/              # Mock JSON: rooms, bookings, users, reviews, facilities
│   ├── hooks/             # useScrollReveal, useMockFetch
│   ├── services/          # Mock service layer (Promise-based, simulated delay)
│   ├── utils/             # Formatters (currency, date, status styles)
│   ├── routes/             # AppRoutes.jsx, ProtectedRoute, AdminProtectedRoute
│   ├── user/
│   │   ├── pages/          # Home, Register, Login, Rooms, RoomDetails, Booking,
│   │   │                    MyBookings, Profile, About, NotFound
│   │   ├── components/     # Hero, SectionHeading, FacilitiesSection, etc.
│   │   ├── layouts/        # UserLayout (Navbar + Outlet + Footer)
│   │   └── routes/          # userRoutes.jsx
│   ├── admin/
│   │   ├── pages/          # AdminLogin, Dashboard, ManageRooms, AddRoom, EditRoom,
│   │   │                    AllBookings, UsersList, Settings
│   │   ├── components/      # AdminSidebar, AdminTopbar, StatCard, RevenueChart,
│   │   │                    OccupancyDonut, RoomForm
│   │   ├── layouts/          # AdminLayout (Sidebar + Topbar + Outlet)
│   │   └── routes/            # adminRoutes.jsx
│   ├── App.jsx
│   └── main.jsx
```

## Demo Access

- **Guest**: use the Register or Login page — any name/email/password works.
- **Admin**: go to `/admin/login` — any email/password works.

## Notes

- Cancelling, editing, or deleting rooms/bookings/users only updates
  in-memory React state (and localStorage for the session) — refreshing
  the page resets most changes except login sessions.
- Dashboard charts (`RevenueChart`, `OccupancyDonut`) are dependency-free,
  animated, and backed entirely by dummy data.
