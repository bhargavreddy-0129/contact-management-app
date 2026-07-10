# Contact Management App

A full-featured contact management application built with React, TypeScript, TailwindCSS, Redux Toolkit, React Query, React Router v6, and Leaflet maps.

## Features

- **Authentication** — Register, login, logout with session persistence via localStorage
- **Contacts** — Create, view, edit, and delete contacts stored in Redux (persisted to localStorage)
- **Charts** — COVID-19 historical line graph (cases, deaths, recovered over time)
- **Maps** — Interactive world map with per-country COVID-19 stats in popups

## Tech Stack

| Tool | Purpose |
|---|---|
| React + TypeScript | UI and type safety |
| TailwindCSS | Styling |
| React Router v6 | Client-side routing |
| Redux Toolkit | Contacts state management |
| TanStack React Query | API data fetching and caching |
| Recharts | Line chart |
| React Leaflet | Interactive map |

## APIs Used

| API | Used For |
|---|---|
| `https://disease.sh/v3/covid-19/all` | Worldwide COVID stats (Dashboard) |
| `https://disease.sh/v3/covid-19/countries` | Per-country data (Maps page) |
| `https://disease.sh/v3/covid-19/historical/all?lastdays=all` | Historical data (Charts page) |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The app runs at `http://localhost:5173` by default.

## Project Structure

```
src/
  pages/
    Login.tsx       # Login page
    Register.tsx    # Registration page
    layout.tsx      # Sidebar layout + protected route wrapper
    Dashboard.tsx   # Stats overview
    Contacts.tsx    # Full contacts CRUD
    Charts.tsx      # COVID line chart
    Maps.tsx        # COVID world map
  store/
    store.ts        # Redux store
    contactsSlice.ts # Contacts reducer
  main.tsx          # App entry point + providers
```

## Deployment

Live URL: _[Add your deployment link here]_

Deployed on Vercel / Netlify — run `npm run build` and point the host to the `dist/` folder.
