CREATE DATABASE IF NOT EXISTS company_db;
USE company_db;

CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    attendance_days INT DEFAULT 0
);

-- Insert dummy data if table is empty
INSERT INTO employees (name, position, department, salary, attendance_days)
SELECT * FROM (SELECT 'Alice Johnson', 'Software Engineer', 'Engineering', 75000.00, 22) AS tmp
WHERE NOT EXISTS (
    SELECT name FROM employees WHERE name = 'Alice Johnson'
) LIMIT 1;

INSERT INTO employees (name, position, department, salary, attendance_days)
SELECT * FROM (SELECT 'Bob Smith', 'Project Manager', 'Operations', 90000.00, 24) AS tmp
WHERE NOT EXISTS (
    SELECT name FROM employees WHERE name = 'Bob Smith'
) LIMIT 1;

INSERT INTO employees (name, position, department, salary, attendance_days)
SELECT * FROM (SELECT 'Charlie Brown', 'Data Analyst', 'Data Science', 65000.00, 20) AS tmp
WHERE NOT EXISTS (
    SELECT name FROM employees WHERE name = 'Charlie Brown'
) LIMIT 1;
