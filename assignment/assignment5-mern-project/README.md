# Task Manager: Final MERN Project

A task list app built with the MERN stack: MongoDB, Express, React and Node.js.

**Live URL:** _add your deployed link here after deployment_

**Repository:** https://github.com/ratan-02/fsd-sem3 (folder `assignment/assignment5-mern-project`)

## Features

- Add a task
- Mark a task as done or not done
- Delete a task
- Tasks are saved in MongoDB and shown newest first

## Technology stack

| Layer | Technology |
|-------|------------|
| Frontend | React 19, Vite |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose 9 |

## Project structure

```
server.js            Express API, MongoDB models, serves the React build
client/              React app (Vite)
  src/App.jsx        Task list, add, toggle and delete
package.json         Server dependencies and scripts
```

## API

| Method | URL | Body | Result |
|--------|-----|------|--------|
| GET | `/api/health` | - | Server and database status |
| GET | `/api/tasks` | - | All tasks, newest first |
| POST | `/api/tasks` | `{ "title": "..." }` | 201 with the new task, 400 if the title is empty |
| PUT | `/api/tasks/:id` | `{ "title"?, "done"? }` | Updated task, 404 if not found |
| DELETE | `/api/tasks/:id` | - | Deleted message, 404 if not found |

## Installation (local)

Requirements: Node.js 22 or newer, and MongoDB running on `127.0.0.1:27017` (or set `MONGO_URI`).

```bash
npm install
npm run build        # installs client packages and builds client/dist
npm start            # http://localhost:5005
```

For development with hot reload, run `npm start` in one terminal and `npm run dev --prefix client` in another. Vite forwards `/api` to port 5005.

## Environment variables

| Name | Default | Purpose |
|------|---------|---------|
| `MONGO_URI` | `mongodb://127.0.0.1:27017/taskManagerDB` | MongoDB connection string (use an Atlas URI when deployed) |
| `PORT` | `5005` | Port the server listens on (hosts like Render set this themselves) |

## Deployment (Render, with MongoDB Atlas)

1. Create a free cluster on MongoDB Atlas and copy its connection string.
2. In Render, create a **Web Service** from this GitHub repository.
3. Set **Root Directory** to `assignment/assignment5-mern-project`.
4. Set **Runtime** to **Node**.
5. Set **Build Command** to `npm run build`.
6. Set **Start Command** to `npm start`.
7. Add the environment variable `MONGO_URI` with the Atlas connection string.
8. Deploy, then open `/api/health` on the Render URL. It should show `"database": "connected"`.
9. Paste the Render URL in the **Live URL** line at the top of this README.
