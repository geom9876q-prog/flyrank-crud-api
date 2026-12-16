const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "../../tasks.db");

const db = new Database(dbPath);

// Create tasks table
db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        done INTEGER DEFAULT 0
    )
`);

// Create index on title
db.exec(`
    CREATE INDEX IF NOT EXISTS idx_tasks_title
    ON tasks(title)
`);

// Seed only when table is empty
const result = db.prepare(
    "SELECT COUNT(*) AS count FROM tasks"
).get();

if (result.count === 0) {
    const insertTask = db.prepare(
        "INSERT INTO tasks (title, done) VALUES (?, ?)"
    );

    insertTask.run("Learn Node.js", 0);
    insertTask.run("Practice DSA", 1);
    insertTask.run("Build Backend API", 0);
}

module.exports = db;
