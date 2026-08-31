# ReCook — React Frontend

React frontend for the Recipe Generator, connected to the Node.js + Express REST API backend.

## Stack

React 19 + Vite, React Router, Axios, Bootstrap 5 + custom CSS.

## Setup

```bash
npm install
cp .env.example .env   # adjust VITE_API_BASE_URL if the backend runs on a different port
npm run dev
```

The app runs at `http://localhost:5173` by default. Make sure the Express backend is running
(default `http://localhost:3000`) — see the backend's own README for how to start it.

## Build

```bash
npm run build
npm run preview
```

## Folder structure

```
src/
├── components/   # Navbar, Footer, RecipeCard, ProtectedRoute (+ matching .css files)
├── pages/        # one page per route (+ matching .css files)
├── context/      # AuthContext — holds the JWT + logged-in user
├── services/     # api.js — the single Axios instance used everywhere
├── App.jsx       # route definitions
├── main.jsx      # entry point
└── index.css     # design tokens + shared button/card/form/badge styles
```
