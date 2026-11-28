# TeamSync

TeamSync is a team management app with separate admin and employee workspaces. Admins can manage employees, departments, and tasks. Employees can view their assigned work and profile. The repository contains a React frontend and an Express/MongoDB API.

## Features

- Email/password registration and login with HTTP-only session cookies
- Role-based admin and employee routes
- Employee directory, employee profiles, and CSV export
- Department management and employee assignments
- Task creation, assignment, status tracking, filters, and Kanban board
- Dashboard summaries and task analytics
- Profile settings and attendance view
- Document library stored in the browser using IndexedDB
- Chat interface with contacts sourced from the API
- ImageKit profile photo uploads
- OpenAPI and Swagger API documentation

## Tech stack

**Frontend:** React, Vite, React Router, Redux Toolkit, TanStack Query, Axios, Tailwind CSS

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, ImageKit

## Repository layout

```text
Team-Sync/
├── backend/
│   ├── docs/                 # OpenAPI and API reference
│   ├── src/                  # Express app, routes, controllers, models, services
│   ├── seedAdmin.js          # Idempotently creates the demo admin account
│   └── seedDemoData.js       # Creates a demo employee, department, and task
└── frontend/
    └── src/                  # React app, routes, features, and shared UI
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- A MongoDB database (local MongoDB or MongoDB Atlas)
- ImageKit credentials for profile photo uploads

There is no root-level npm script. Install and run the frontend and backend from their own folders.

## Local setup

### 1. Configure the backend

```bash
cd backend
npm install
```

Create `backend/.env` with your own values:

```dotenv
PORT=4000
MONGO_URL=mongodb://127.0.0.1:27017/teamsync
ACCESS_TOKEN_SECRET=replace_with_a_long_random_secret
REFRESH_TOKEN_SECRET=replace_with_a_different_long_random_secret
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_END=https://ik.imagekit.io/your_imagekit_id
FRONTEND_URL=http://localhost:5173
```

`FRONTEND_URL` is optional for local Vite development because `http://localhost:5173` is already allowed. For multiple frontend origins, provide a comma-separated list. Never commit `.env` or real credentials.

Start the API:

```bash
npm start
```

The backend listens on `http://localhost:4000` by default. For auto-restart during development, run:

```bash
npx nodemon server.js --watch src --watch server.js
```

### 2. Configure and start the frontend

In another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env.local` to use your local API instead of the deployed default:

```dotenv
VITE_API_URL=http://localhost:4000/api
```

Start Vite:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

The frontend expects `VITE_API_URL` to be an absolute URL. If it is unset or relative (for example `/api`), the app uses the deployed API default `https://teamsync-server-ofmy.onrender.com/api`.

## Demo accounts and sample data

The sign-in and sign-up pages display these demo credentials:

| Role | Email | Password |
|---|---|---|
| Admin | `admin@teamsync.local` | `12345678` |
| Employee | `demo.employee@teamsync.local` | `12345678` |

These accounts must exist in the same MongoDB database used by the backend. From `backend`, run the seed commands after configuring `.env`:

```bash
npm run seed:admin
npm run seed:demo
```

`seed:admin` creates the admin account if it does not already exist. `seed:demo` creates the demo employee and links that employee to a demo department and task. The seed scripts are idempotent for these records; they do not reset an existing account's password. These public demo credentials are for demonstration data only.

Public registration always creates an employee account. Admin pages require signing in with an account whose database role is `admin`.

## API documentation

With the backend running, open:

- API reference: [http://localhost:4000/api-reference](http://localhost:4000/api-reference)
- Swagger UI: [http://localhost:4000/api-docs](http://localhost:4000/api-docs)
- OpenAPI specification: [backend/docs/openapi.yaml](backend/docs/openapi.yaml)

All API endpoints are under `/api`. Login and registration set HTTP-only cookies; the frontend Axios client uses `withCredentials` to send them. The browser cannot read these cookies directly.

## Deployment on Render

Deploy the frontend and backend as separate services from this repository.

### Frontend static site

- **Root Directory:** `frontend`
- **Build Command:** `npm install && npm run build`
- **Publish Directory:** `dist`
- **Environment variable:** `VITE_API_URL=https://teamsync-server-ofmy.onrender.com/api`

Vite embeds this variable at build time, so rebuild/redeploy the static site after changing it.

### Backend web service

- **Root Directory:** `backend`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- Add the backend variables from the local configuration section in Render's Environment settings.
- Set `FRONTEND_URL` to the exact frontend origin, without a trailing slash. For the current site:

  ```text
  https://teamsync-workspace.onrender.com
  ```

The backend API is currently hosted at `https://teamsync-server-ofmy.onrender.com`.

## Troubleshooting

- **Browser shows a CORS error:** Confirm the backend's `FRONTEND_URL` exactly matches the frontend origin, then redeploy the backend.
- **Requests go to the frontend domain or return a frontend 404:** Set the frontend's `VITE_API_URL` to the backend URL above and rebuild the frontend.
- **Login responds with `employee not found`:** Seed the account into the database configured for the deployed backend. A local `.env` may point to a different database.
- **MongoDB connection fails:** Check `MONGO_URL` and the database network/access configuration.
- **Profile uploads fail:** Configure valid ImageKit public key, private key, and URL endpoint values.

## Useful frontend commands

Run these from `frontend`:

```bash
npm run dev       # Start the Vite development server
npm run build     # Build the production site into dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## Useful backend commands

Run these from `backend`:

```bash
npm start             # Start the API
npm run seed:admin    # Create the demo admin
npm run seed:demo     # Create the demo employee, department, and task
```
