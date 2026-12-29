# Exp 12: Student Management System (SMS)

React frontend, Express REST API and MongoDB, packaged with Docker and deployed on Render.

## Structure

```
server.js            Express server: /api/students routes and the built React app
client/              React app (Vite)
  src/App.jsx        Add, edit, list and delete students
Dockerfile           Multi-stage build: builds React, then runs the server
```

## Run locally (without Docker)

Requirements: Node.js 22 or newer, MongoDB on `127.0.0.1:27017` (or set `MONGO_URI`).

```bash
npm install
npm run build          # builds client/dist
npm start              # http://localhost:5004
```

For development with hot reload, run `npm start` in one terminal and `npm run dev --prefix client` in another, then open the Vite URL. Vite forwards `/api` to port 5004.

## Run with Docker

```bash
docker build -t sms .
docker run --rm -p 5004:5004 -e MONGO_URI=mongodb://host.docker.internal:27017 sms
```

Open http://localhost:5004.

## API

| Method | URL | Body | Result |
|--------|-----|------|--------|
| GET | `/api/health` | - | `{ "status": "ok" }` |
| GET | `/api/students` | - | All students |
| POST | `/api/students` | `{ name, age, course }` | 201 with the new student, 400 if a field is missing |
| PUT | `/api/students/:id` | any of `name`, `age`, `course` | Updated student, 404 if not found |
| DELETE | `/api/students/:id` | - | Deleted message, 404 if not found |

## Environment variables

| Name | Default | Purpose |
|------|---------|---------|
| `MONGO_URI` | `mongodb://127.0.0.1:27017` | MongoDB connection string (use an Atlas URI on Render) |
| `PORT` | `5004` | Port the server listens on (Render sets this itself) |

Data is stored in the `smsDB` database, `students` collection.

## Deploy on Render

1. Push this folder to GitHub.
2. In Render, create a **Web Service** from the repository.
3. Set **Root Directory** to `experiments/exp12-sms`.
4. Set **Environment** to **Docker**.
5. Add the environment variable `MONGO_URI` with your MongoDB Atlas connection string.
6. Deploy, then check `/api/health` on the Render URL.
