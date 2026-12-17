const express = require("express");
const mysql = require("mysql2");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MySQL connection
const db = require("./db");

// GET: Display all tasks
app.get("/api/tasks", (req, res) => {
    db.query("SELECT * FROM tasks ORDER BY id DESC", (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});

// POST: Add a new task
app.post("/api/tasks", (req, res) => {
    const { task_name, priority, due_date } = req.body;

    if (!task_name || !task_name.trim()) {
        return res.status(400).json({ error: "Task name is required" });
    }

    const sql = `
        INSERT INTO tasks (task_name, priority, due_date)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [task_name.trim(), priority || "Low", due_date || null],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Task added successfully",
                id: result.insertId
            });
        }
    );
});

// PUT: Edit a task
app.put("/api/tasks/:id", (req, res) => {
    const { task_name, priority, due_date, completed } = req.body;

    const sql = `
        UPDATE tasks
        SET task_name = ?, priority = ?, due_date = ?, completed = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [task_name, priority, due_date || null, completed ? 1 : 0, req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: "Task not found" });
            }

            res.json({ message: "Task updated successfully" });
        }
    );
});

// DELETE: Remove a task
app.delete("/api/tasks/:id", (req, res) => {
    db.query(
        "DELETE FROM tasks WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ error: "Task not found" });
            }

            res.json({ message: "Task deleted successfully" });
        }
    );
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});