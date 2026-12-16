
const express = require("express");

const router = express.Router();
const db = require("../config/database");

// GET all tasks
router.get("/", (req, res) => {

    const tasks = db.prepare("SELECT * FROM tasks").all();

    const formattedTasks = tasks.map(task => ({
        ...task,
        done: Boolean(task.done)
    }));

    res.status(200).json(formattedTasks);
});

// GET task by ID
router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid task ID"
        });
    }

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);

    if (!task) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    task.done = Boolean(task.done);

    res.status(200).json(task);
});


router.put("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid task ID"
        });
    }

    const { title, done } = req.body;

    if (
        (title !== undefined &&
            (typeof title !== "string" || !title.trim())) ||
        (done !== undefined && typeof done !== "boolean") ||
        (title === undefined && done === undefined)
    ) {
        return res.status(400).json({
            error: "Invalid task update"
        });
    }

    const existingTask = db.prepare(
        "SELECT * FROM tasks WHERE id = ?"
    ).get(id);

    if (!existingTask) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    const updatedTitle = title !== undefined
        ? title.trim()
        : existingTask.title;

    const updatedDone = done !== undefined
        ? done
        : Boolean(existingTask.done);

    db.prepare(
        "UPDATE tasks SET title = ?, done = ? WHERE id = ?"
    ).run(updatedTitle, updatedDone ? 1 : 0, id);

    const updatedTask = db.prepare(
        "SELECT * FROM tasks WHERE id = ?"
    ).get(id);

    updatedTask.done = Boolean(updatedTask.done);

    return res.status(200).json(updatedTask);
});



router.post("/", (req, res) => {

    const { title } = req.body;

    // Validation
    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            error: "Task title is required"
        });
    }

    // Insert into database
    const result = db.prepare(
        "INSERT INTO tasks (title, done) VALUES (?, ?)"
    ).run(title.trim(), 0);

    // Fetch newly created task
    const newTask = db.prepare(
        "SELECT * FROM tasks WHERE id = ?"
    ).get(result.lastInsertRowid);

    newTask.done = Boolean(newTask.done);

    return res.status(201).json(newTask);
});


router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid task ID"
        });
    }

    const result = db.prepare(
        "DELETE FROM tasks WHERE id = ?"
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            error: "Task not found"
        });
    }

    return res.status(204).send();
});




module.exports = router;
