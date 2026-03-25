<h1 align="center">
  <br>
  Employee Management System
  <br>
</h1>

<h4 align="center">A comprehensive, modern full-stack web application for tracking, analyzing, and managing employees.</h4>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite">
  <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-404D59?style=for-the-badge" alt="Express.js">
  <img src="https://img.shields.io/badge/MySQL-00000F?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
</p>

## 🌐 Live Deployments
* **Frontend (React UI)**: [https://employee-dbms-jn88-iz67twz0q-pratyakshrais-projects.vercel.app/](https://employee-dbms-jn88-iz67twz0q-pratyakshrais-projects.vercel.app/)
* **Backend (Express API)**: [https://employee-dbms-eta.vercel.app/api/employees](https://employee-dbms-eta.vercel.app/api/employees)

---

## 📝 Table of Contents
- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Architecture](#-project-architecture)
- [Prerequisites](#-prerequisites)
- [Installation & Setup](#-installation--setup)
- [API Reference](#-api-reference)
- [Database Schema](#-database-schema)
- [License](#-license)

---

## 📖 About the Project

The **Employee Management System (EMS)** is an end-to-end database application that offers administrators complete oversight into their workforce. Built with a responsive React frontend and a powerful Express REST API, it provides robust CRUD functionality paired with a dynamic attendance-based salary processing engine. 

---

## ✨ Key Features

- **Dashboard**: A beautifully styled, responsive table view of all operational employees.
- **Advanced Navigation**: Quickly locate the first or last registered employee using optimized native endpoints.
- **Search Engine**: Lightning-fast searching via multiple fields (Name, Position, Department).
- **CRUD Operations**: Seamlessly create, edit, or terminate database records via intuitive forms without writing a single line of SQL.
- **Dynamic Payroll processing**: A robust calculation engine that factors in Base Salary and monthly Attendance Days to yield a Net Payscale and a Performance Grade (A, B, C).

---

## 🛠 Tech Stack

### Client (Frontend)
- **React 18** (Vite Scaffolded)
- **React Router DOM** (Single Page Application Routing)
- **Axios** (Promise-based API communication)
- **Lucide React** (Modern, scalable SVG Icons)
- **Vanilla CSS3** (Rich UX with dynamic gradients, micro-animations, and glassmorphic elements)

### Server (Backend)
- **Node.js**
- **Express.js** (REST API framework)
- **MySQL2** (High-performance SQL driver)
- **CORS & Dotenv** (Security architecture)

---

## 📁 Project Architecture

```text
employee-management-system/
├── backend/
│   ├── .env                 # Database credentials
│   ├── package.json         # Node dependencies
│   └── server.js            # Express API Configuration & Routes
│
├── frontend/
│   ├── src/
│   │   ├── pages/           # React Views (EmployeeList, EmployeeForm, ProcessSalary)
│   │   ├── App.jsx          # Route Definitions
│   │   ├── index.css        # Global SCSS/CSS configurations
│   │   └── main.jsx         # React DOM bootstrapper
│   └── package.json         # React dependencies
│
├── database.sql             # MySQL Schema Initialization Script
├── start_app.bat            # 1-Click Bootstrap Launcher
└── README.md
```

---

## ⚙️ Prerequisites

To run this application, you will need the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16+)
- npm (Node Package Manager)
- [MySQL](https://www.mysql.com/) Server (v8.0+) actively running locally.

---

## 🚀 Installation & Setup

1. **Clone or Download the Repository**

2. **Initialize the Database**
   Open your MySQL Command Line or Workbench, log in, and execute the queries contained in `database.sql` to generate the `company_db` schema.

3. **Configure the Environment**
   Navigate to `/backend/.env` and update the local credentials to match your SQL authentication:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=company_db
   ```

4. **Install Dependencies**
   * **Backend**: Open a terminal in `/backend` -> Run `npm install`
   * **Frontend**: Open a terminal in `/frontend` -> Run `npm install`

5. **Fire It Up 🔥**
   For Windows users, simply double-click **`start_app.bat`**. This automated script will instantiate both the UI and the API in parallel terminals. 
   *(The application will be universally hosted on `http://localhost:5173/`)*

---

## 📡 API Reference

#### Base URL: `http://localhost:5000/api/employees`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Retrieves entire employment roster. |
| `GET` | `/first` | Returns the topologically first record via ID constraint. |
| `GET` | `/last` | Returns the most recently appended record. |
| `GET` | `/search?q=` | Full-text comparison against specific keywords. |
| `POST` | `/` | Injects a new entity into the primary schema. |
| `PUT` | `/:id` | Patches an existing entity blueprint. |
| `DELETE` | `/:id` | Permanently scrubs the entity from the database. |
| `GET` | `/:id/process` | Executes the dynamic Payscale calculating engine. |

---

## 🏗 Database Schema

```sql
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    position VARCHAR(255) NOT NULL,
    department VARCHAR(255) NOT NULL,
    salary DECIMAL(10, 2) NOT NULL,
    attendance_days INT DEFAULT 0
);
```

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE.md file for details. Built primarily as an educational demonstration of Full-Stack Data Operations architectures.
