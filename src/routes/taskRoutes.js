
const express = require("express");

const router = express.Router();

// In-memory task storage
const tasks = [
    { id: 1, title: "Learn Node.js", done: false },
    { id: 2, title: "Practice DSA", done: true },
    { id: 3, title: "Build Backend API", done: false }
];

// GET all tasks
router.get("/", (req, res) => {
    res.status(200).json(tasks);
});

// GET task by ID
router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            error: "Invalid task ID"
        });
    }

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    res.status(200).json(task);
});

router.post("/", (req, res) => {

    const { title } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            error: "Task title is required"
        });
    }

    const newTask = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title: title.trim(),
        done: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});


router.put("/:id", (req, res) => {

    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        error: "Invalid task ID"
    });
}

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            error: `Task ${id} not found`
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

    if (title !== undefined) {
        task.title = title.trim();
    }

    if (done !== undefined) {
        task.done = done;
    }

    return res.status(200).json(task);
});


router.delete("/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
        error: "Invalid task ID"
    });
}

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: `Task ${id} not found`
        });
    }

    tasks.splice(index, 1);

    return res.status(204).send();
});



module.exports = router;
