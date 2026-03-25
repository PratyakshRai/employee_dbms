import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList';
import EmployeeForm from './pages/EmployeeForm';
import ProcessSalary from './pages/ProcessSalary';

function App() {
  return (
    <Router>
      <div className="navbar">
        <div style={{fontWeight: '700', fontSize: '1.25rem', marginRight: '2rem', color: 'var(--text-main)'}}>
          EMS Portal
        </div>
        <Link to="/" className="nav-link">Dashboard</Link>
        <Link to="/add" className="nav-link">Add Employee</Link>
      </div>
      <div className="container">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<EmployeeForm />} />
          <Route path="/edit/:id" element={<EmployeeForm />} />
          <Route path="/process/:id" element={<ProcessSalary />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
