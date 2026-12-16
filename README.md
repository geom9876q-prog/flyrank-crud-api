# FlyRank CRUD API — SQLite

A RESTful Task Management API built using **Node.js, Express.js, and SQLite**. This project extends the original CRUD API by replacing in-memory storage with persistent SQLite database storage.

## Tech Stack

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Swagger UI

## Features

- Create, read, update, and delete tasks.
- SQLite database for persistent storage.
- Automatic database and table creation.
- Three sample tasks seeded only when the database is empty.
- Parameterized SQL queries.
- Input validation and appropriate HTTP status codes.
- Swagger API documentation.
- Database index on the `title` column.

## Why SQLite?

SQLite was chosen because it is lightweight, requires no separate database server, and stores data in a single file. It is easy to configure and allows task data to persist even after the application restarts.

## Project Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd flyrank-crud-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

The server starts using `src/server.js`.

The SQLite database is automatically created when the application starts for the first time.

## Database

- Database: `tasks.db`
- Location: Project root directory.
- Table: `tasks`

The `tasks` table contains:

| Column | Type | Description |
|---|---|---|
| id | INTEGER | Primary key, auto-incremented |
| title | TEXT | Task title |
| done | INTEGER | Completion status (0 or 1) |

The database automatically creates the table and inserts three sample tasks if the table is empty.

The `tasks.db` file is excluded from Git so that a fresh clone creates its own database.

## API Endpoints

Base URL: `http://localhost:4001`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Example SQL Query

Retrieve all completed tasks:

```sql
SELECT * FROM tasks WHERE done = 1;
```

This query returns tasks whose completion status is `1`.

## Database Index

An index named `idx_tasks_title` was created on the `title` column.

```sql
CREATE INDEX IF NOT EXISTS idx_tasks_title
ON tasks(title);
```

An index helps SQLite locate matching records more efficiently for queries that can use that indexed column.

## Database Browser Screenshot

The following screenshot shows the `tasks` table and its records in DB Browser for SQLite.

![Database Browser Screenshot](docs/screenshots/database-browser.png)

## API Documentation

Swagger UI is available at:

`http://localhost:4001/docs`

## Persistence

Task data is stored in `tasks.db`, not in application memory. Therefore, created and updated tasks remain available after restarting the server.


