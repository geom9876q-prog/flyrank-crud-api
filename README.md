# FlyRank CRUD API — SQLite + Supabase Authentication

A RESTful Task Management API built using **Node.js, Express.js, SQLite, and Supabase Auth**.

This project includes persistent task storage using SQLite and user authentication using Supabase Auth with JWT-based protected routes.

## Tech Stack

- Node.js
- Express.js
- SQLite
- better-sqlite3
- Supabase Auth
- @supabase/supabase-js
- dotenv
- Swagger UI

## Features

### Task Management
- Create, read, update, and delete tasks.
- SQLite database for persistent storage.
- Automatic database and table creation.
- Three sample tasks seeded only when the database is empty.
- Parameterized SQL queries.
- Input validation and appropriate HTTP status codes.
- Database index on the `title` column.

### Authentication
- User signup and login using Supabase Auth.
- JWT access-token verification.
- Reusable authentication middleware.
- Protected profile and dashboard endpoints.
- Logout with Supabase session revocation.
- Public endpoint accessible without authentication.

### API Documentation
- Swagger UI documentation.
- Bearer JWT authentication support.
- Protected endpoints identified with security requirements.

## Why SQLite?

SQLite was chosen because it is lightweight, requires no separate database server, and stores data in a single file. It allows task data to persist even after the application restarts.

## Supabase Authentication

Supabase Auth handles user identity and authentication. The application uses access tokens to authenticate requests to protected endpoints.

SQLite remains responsible for storing task data.

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/geom9876q-prog/flyrank-crud-api.git
cd flyrank-crud-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_publishable_key
PORT=4001
```

Get the Supabase URL and publishable key from your Supabase project settings.

**Never commit your actual `.env` file or expose your credentials.**

### 4. Start the server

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

### Task CRUD

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| GET | `/tasks/:id` | Retrieve a task by ID |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Login and receive access and refresh tokens |
| POST | `/auth/logout` | Logout authenticated user |

### Public and Protected Routes

| Method | Endpoint | Access |
|---|---|---|
| GET | `/public/info` | Public |
| GET | `/protected/profile` | Protected |
| GET | `/protected/dashboard` | Protected |

Protected routes require a valid JWT access token in the Authorization header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

Requests without a valid token receive an HTTP `401 Unauthorized` response.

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

![Database Browser Screenshot](screenshots/DB%20BROWSER%20SQLITE.png)

## API Documentation

Swagger UI is available at:

`http://localhost:4001/docs`

Swagger supports Bearer JWT authorization for protected endpoints.

## Persistence

Task data is stored in `tasks.db`, not in application memory. Therefore, created and updated tasks remain available after restarting the server.

## Security

- Environment variables are stored in `.env`.
- `.env` is excluded from Git.
- `.env.example` contains placeholders only.
- Protected routes verify JWT access tokens through Supabase Auth.
- Refresh tokens and secret credentials must never be committed to the repository.



