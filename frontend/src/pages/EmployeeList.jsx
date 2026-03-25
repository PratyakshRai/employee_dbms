import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Search, Plus, Trash2, Edit, Calculator, ArrowLeft, ArrowRight } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/employees';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchEmployees = async () => {
    try {
        setLoading(true);
        const res = await axios.get(API_URL);
        setEmployees(res.data);
    } catch (err) {
        console.error('Error fetching employees', err);
    } finally {
        setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
        fetchEmployees();
        return;
    }
    try {
        setLoading(true);
        const res = await axios.get(`${API_URL}/search?q=${searchQuery}`);
        setEmployees(res.data);
    } catch (err) {
        console.error('Search error', err);
    } finally {
        setLoading(false);
    }
  };

  const handleFetchFirst = async () => {
    try {
        const res = await axios.get(`${API_URL}/first`);
        if (res.data) setEmployees([res.data]);
        else setEmployees([]);
    } catch (err) {
        console.error(err);
    }
  };

  const handleFetchLast = async () => {
    try {
        const res = await axios.get(`${API_URL}/last`);
        if (res.data) setEmployees([res.data]);
        else setEmployees([]);
    } catch (err) {
        console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
        try {
            await axios.delete(`${API_URL}/${id}`);
            fetchEmployees();
        } catch (err) {
            console.error('Delete error', err);
        }
    }
  };

  return (
    <div>
      <div className="header">
        <h1 className="header-title">Employee Directory</h1>
        <Link to="/add" className="btn btn-primary">
          <Plus size={18} /> Add Employee
        </Link>
      </div>

      <div className="content-box">
        <div className="toolbar">
            <form onSubmit={handleSearch} className="search-bar">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search by name, position..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="btn btn-secondary">
                    <Search size={18} /> Search
                </button>
            </form>

            <div className="action-buttons">
                <button onClick={handleFetchFirst} className="btn btn-outline" title="View First Record">
                    <ArrowLeft size={18} /> First
                </button>
                <button onClick={handleFetchLast} className="btn btn-outline" title="View Last Record">
                    Last <ArrowRight size={18} />
                </button>
                <button onClick={fetchEmployees} className="btn btn-outline">
                    View All
                </button>
            </div>
        </div>

        {loading ? (
            <p>Loading records...</p>
        ) : employees.length === 0 ? (
            <p className="text-muted" style={{textAlign: 'center', padding: '2rem'}}>No employees found.</p>
        ) : (
            <div className="table-wrapper">
                <table className="table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Position</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id}>
                                <td>{emp.id}</td>
                                <td><strong style={{color: 'var(--text-main)'}}>{emp.name}</strong></td>
                                <td>{emp.position}</td>
                                <td>{emp.department}</td>
                                <td>${Number(emp.salary).toLocaleString()}</td>
                                <td>
                                    <div style={{display: 'flex', gap: '0.5rem'}}>
                                        <button onClick={() => navigate(`/edit/${emp.id}`)} className="btn btn-outline btn-icon" title="Edit">
                                            <Edit size={16} />
                                        </button>
                                        <button onClick={() => navigate(`/process/${emp.id}`)} className="btn btn-secondary btn-icon" title="Process Salary">
                                            <Calculator size={16} />
                                        </button>
                                        <button onClick={() => handleDelete(emp.id)} className="btn btn-danger btn-icon" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </div>
    </div>
  );
}
