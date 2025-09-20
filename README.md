# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


A React application that tracks the International Space Station (ISS) in real-time using the Open Notify ISS API.
The app displays the ISS location on an interactive world map, updates automatically every 5 seconds, and keeps a history of past positions.

Live Map – Interactive world map (Leaflet + OpenStreetMap).

 Real-Time Tracking – Fetches ISS location from Open Notify every 5 seconds.

 ISS Marker – Custom blue marker shows the ISS location.

 Popup Info – Latitude, Longitude, and Timestamp displayed on marker click.

 Refresh Button – Manual update option with loading state.

 History Page – Table of past ISS locations (last 50 stored).

 Clear History – Option to reset stored positions.

 Persistent State – Redux Toolkit + Redux Persist keeps data after reloads.

 Tech Stack

React (UI framework)

Redux Toolkit (state management)

Redux Persist (state persistence)

React Router (navigation between Map and History)

React-Leaflet & Leaflet (map rendering)

Open Notify ISS API (http://api.open-notify.org/iss-now.json)