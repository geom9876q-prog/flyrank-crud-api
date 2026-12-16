
const express = require("express");
const taskRoutes = require("./routes/taskRoutes");
const swaggerDocument = require("./config/swagger");
const swaggerUi = require("swagger-ui-express");
const db = require("./config/database");

const app = express();

app.use(express.json());

const PORT = 4001;

app.get("/", (req, res) => {
    res.json({
        name: "Task API",
        version: "1.0",
        endpoints: ["/tasks"]
    });
});

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

// Task routes
app.use("/tasks", taskRoutes);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
