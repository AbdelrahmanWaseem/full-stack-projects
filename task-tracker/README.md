# MERN Task Tracker (Learning Project)

A small full-stack Task Tracker built with **MongoDB, Express, React, and Node.js** using plain JavaScript (ES Modules) with JSDoc type hints so it's easy to learn now and straightforward to migrate to TypeScript later.

## Features

- Create tasks with a priority (`low`, `medium`, `high`)
- Mark tasks as completed / active
- Edit task titles inline
- Filter tasks (`All`, `Active`, `Completed`) with live counts
- Delete tasks

## Folder Structure

```text
task-tracker/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/tasksApi.js  # All HTTP requests to the backend
│   │   ├── components/      # Focused, reusable UI pieces
│   │   ├── App.jsx          # Main page state and action handlers
│   │   ├── index.css        # Plain CSS styles
│   │   └── main.jsx         # React entry point
│   └── vite.config.js       # Proxies /api requests to port 5000
└── server/                  # Node.js + Express + Mongoose backend
    ├── src/
    │   ├── config/db.js          # MongoDB connection
    │   ├── controllers/          # Endpoint logic (req -> DB -> res)
    │   ├── middleware/           # 404 and centralized error handling
    │   ├── models/Task.js        # Mongoose schema & model
    │   ├── routes/taskRoutes.js  # URL + HTTP method mapping
    │   ├── app.js                # Express app setup
    │   └── server.js             # Entry point (loads env, connects DB, listens)
    └── .env.example
```

## Prerequisites

- **Node.js** (installed and available in your terminal)
- **MongoDB** running locally at `mongodb://127.0.0.1:27017`
  (If you don't have local MongoDB installed yet, install MongoDB Community Server or put a free MongoDB Atlas connection string in `server/.env` as `MONGODB_URI`.)

## How to Run Locally

Open two terminals:

### 1. Start the Backend (`server/`)

```bash
cd server
npm install
# Copy .env.example to .env if server/.env does not exist yet
npm run dev
```

API will run at `http://localhost:5000`.
Test health check: `http://localhost:5000/api/health`.

### 2. Start the Frontend (`client/`)

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API and database connection status |
| `GET` | `/api/tasks` | List all tasks (optional: `?status=active` or `?status=completed`) |
| `GET` | `/api/tasks/:id` | Get one task by ID |
| `POST` | `/api/tasks` | Create a task (`{ "title": "...", "priority": "medium" }`) |
| `PATCH` | `/api/tasks/:id` | Update `title`, `completed`, and/or `priority` |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Next Learning Steps

1. Add a `dueDate` field (follow the flow: `Task.js` → `taskController.js` → `TaskForm.jsx` → `TaskItem.jsx`).
2. Switch filtering in `App.jsx` to call `fetchTasks(filter)` so MongoDB does the filtering instead of React.
3. Migrate one file at a time to **TypeScript** (`.js`/`.jsx` → `.ts`/`.tsx`) — the JSDoc types in `tasksApi.js` and `TASK_PRIORITIES` in `Task.js` show where to start.
