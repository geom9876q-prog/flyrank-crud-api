
# FlyRank CRUD API

A simple REST API built using Node.js and Express.js
to manage tasks through CRUD operations.

## Tech Stack
- Node.js
- Express.js
- Swagger UI
- JavaScript

## Installation

```bash
npm install
npm start
```

Server runs at http://localhost:4001

Swagger documentation:
http://localhost:4001/docs

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | API information |
| GET | /health | Health check |
| GET | /tasks | Get all tasks |
| GET | /tasks/:id | Get task by ID |
| POST | /tasks | Create task |
| PUT | /tasks/:id | Update task |
| DELETE | /tasks/:id | Delete task |

## Storage
Tasks are stored in an in-memory array.
Data resets when the server restarts.

## Swagger Screenshot

![Swagger UI](screenshots/swagger.png)
