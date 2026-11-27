# AI MedCare — Predictive Medical Equipment Maintenance System

A full-stack predictive maintenance platform for critical medical equipment built with **React 18 (Vite)**, **Tailwind CSS**, **Axios**, **React Router**, **Node.js + Express.js**, and **SQLite**.

## Project Structure

```text
AI-MedCare/
├── client/                 # React + Vite + Tailwind CSS + Axios frontend
│   ├── public/images/      # Medical device assets
│   └── src/
│       ├── components/     # Reusable UI components, forms, tables, modals
│       ├── pages/          # Route-level detail views
│       └── services/api.js # Axios REST API client
└── server/                 # Node.js + Express.js + SQLite backend
    ├── controllers/        # Input validation and HTTP handlers
    ├── database/           # SQLite database.db & seed scripts
    ├── models/             # SQLite data access layer
    ├── routes/             # Express REST API routes
    └── server.js           # Express server entry point
```

## REST API Endpoints

### Equipment Fleet (`/api/equipment`)
- `GET /api/equipment` — Retrieve all records (supports query filters: `?category=icu&status=Operational&search=ventilator&sort=health-desc`)
- `GET /api/equipment/category/:category` — Filter records by category path parameter
- `GET /api/equipment/:id` — Retrieve a single equipment record by ID path parameter
- `POST /api/equipment` — Register a new medical equipment record
- `PUT /api/equipment/:id` — Update an existing equipment record
- `DELETE /api/equipment/:id` — Remove an equipment record
- `POST /api/equipment/reset` — Restore default sample equipment records

### Maintenance Work Orders (`/api/work-orders`)
- `GET /api/work-orders` — Retrieve work orders (`?status=&priority=`)
- `POST /api/work-orders` — Dispatch a new work order
- `PUT /api/work-orders/:id` — Update work order status/details
- `DELETE /api/work-orders/:id` — Delete a work order

## Running Locally

### 1. Start the Express + SQLite Backend
```bash
cd server
npm install
npm start
```
The API server runs on `http://localhost:3001`.

### 2. Start the React Frontend (Development)
```bash
cd client
npm install
npm run dev
```
The React client runs on `http://localhost:5173`.
