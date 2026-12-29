# FSD Workshop-I (25VA351): Lab Repository

Experiments and projects from the FSD Workshop-I lab: Node.js, Express, MongoDB and deployment.

## Folder structure

```
productrestapi/        Product REST API with a single-page UI
experiments/           Lab experiments 1 to 12, one folder each
  exp01-events/              EventEmitter, DOM-like events, event loop
  exp02-fs-crud/             File and folder CRUD with fs
  exp03-http-server/         Basic http server
  exp04-graphql/             GraphQL API with express-graphql
  exp05-routes/              GET, POST, PUT, DELETE routes
  exp06-static-pages/        Separate HTML page per route
  exp07-mongo-setup/         Create studentDB and students collection
  exp08-students-crud/       Insert, find, $set update, delete
  exp09-students-api/        Students REST API with MongoDB
  exp11-docker/              Dockerfile for the exp 9 API
  exp12-sms/                 Student Management System: React + Express + MongoDB, Docker, Render
experiments/package.json   Shared dependencies for exp 1 to 9 and 11
experiments/.dockerignore  Build context rules for exp 11
```

## Setup

Requirements: Node.js 20 or newer, and MongoDB running on `127.0.0.1:27017` (or set `MONGO_URI`).

```bash
cd experiments
npm install
node exp01-events/exp01-events.js
```

Each experiment's own folder has the exact run command at the top of its file.

## Environment variables

| Name | Default | Used by |
|------|---------|---------|
| `MONGO_URI` | `mongodb://127.0.0.1:27017` | exp07, exp08, exp09 |
| `PORT` | `5003` | exp09 |

Copy values into a `.env` file if you use one. `.env` is ignored by git.
