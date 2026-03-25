const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const port = process.env.PORT || 5000;

// Database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'company_db',
    ssl: process.env.DB_HOST && process.env.DB_HOST !== 'localhost' ? { rejectUnauthorized: true } : undefined,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Utility to catch async errors
const asyncHandler = fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

// 1. View all records
app.get('/api/employees', asyncHandler(async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM employees ORDER BY id ASC');
    res.json(rows);
}));

// 1. View First record
app.get('/api/employees/first', asyncHandler(async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM employees ORDER BY id ASC LIMIT 1');
    res.json(rows[0] || null);
}));

// 1. View Last record
app.get('/api/employees/last', asyncHandler(async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM employees ORDER BY id DESC LIMIT 1');
    res.json(rows[0] || null);
}));

// 1. Search records
app.get('/api/employees/search', asyncHandler(async (req, res) => {
    const { q } = req.query;
    if (!q) {
        return res.status(400).json({ error: 'Search query "q" is required' });
    }
    const [rows] = await pool.query('SELECT * FROM employees WHERE name LIKE ? OR position LIKE ? OR department LIKE ?', [`%${q}%`, `%${q}%`, `%${q}%`]);
    res.json(rows);
}));

// 2. DML Operations
// Insert record
app.post('/api/employees', asyncHandler(async (req, res) => {
    const { name, position, department, salary, attendance_days } = req.body;
    const [result] = await pool.query(
        'INSERT INTO employees (name, position, department, salary, attendance_days) VALUES (?, ?, ?, ?, ?)',
        [name, position, department, salary, attendance_days || 0]
    );
    res.status(201).json({ id: result.insertId, name, position, department, salary, attendance_days });
}));

// Update record
app.put('/api/employees/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { name, position, department, salary, attendance_days } = req.body;
    const [result] = await pool.query(
        'UPDATE employees SET name=?, position=?, department=?, salary=?, attendance_days=? WHERE id=?',
        [name, position, department, salary, attendance_days, id]
    );
    if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.json({ id, name, position, department, salary, attendance_days });
}));

// Delete record
app.delete('/api/employees/:id', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const [result] = await pool.query('DELETE FROM employees WHERE id=?', [id]);
    if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    res.status(204).send();
}));

// 3. Processing: Payscale Calculation & Grade Computation
app.get('/api/employees/:id/process', asyncHandler(async (req, res) => {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM employees WHERE id=?', [id]);
    if (rows.length === 0) {
        return res.status(404).json({ error: 'Employee not found' });
    }
    const emp = rows[0];
    
    // Process calculation
    const currentSalary = parseFloat(emp.salary);
    const attendance = emp.attendance_days;

    // Bonus purely based on attendance (e.g., $100 per day above 20 days)
    let bonus = 0;
    if (attendance > 20) {
        bonus = (attendance - 20) * 100;
    } else if (attendance < 15) {
        // Deduction if attendance is too low
        bonus = (attendance - 15) * 100; // Negative bonus
    }

    const netSalary = currentSalary + bonus;

    let grade = 'C';
    if (netSalary > 80000) grade = 'A';
    else if (netSalary > 50000) grade = 'B';

    res.json({
        employee: emp,
        processingDetails: {
            baseSalary: currentSalary,
            attendanceDays: attendance,
            computedBonus: bonus,
            netPayscale: netSalary,
            grade
        }
    });
}));

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!', details: err.message });
});

app.listen(port, () => {
    console.log(`Backend server running on port ${port}`);
});

// Export the Express API for Vercel
module.exports = app;
