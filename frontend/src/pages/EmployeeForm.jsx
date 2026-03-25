import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { Save, UserCircle } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/employees';

export default function EmployeeForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        name: '',
        position: '',
        department: '',
        salary: '',
        attendance_days: 20
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditMode) {
            const fetchEmployee = async () => {
                try {
                    const res = await axios.get(`${API_URL}/search?q=${id}`); // Reusing search or first etc, but wait. I dont have GET /id
                    // I'll fetch 'first' or all and filter, or just make a request. Let's fetch all and filter for now as a workaround
                    const all = await axios.get(API_URL);
                    const emp = all.data.find(e => e.id.toString() === id);
                    if (emp) {
                        setFormData({
                            name: emp.name,
                            position: emp.position,
                            department: emp.department,
                            salary: emp.salary,
                            attendance_days: emp.attendance_days
                        });
                    }
                } catch (err) {
                    console.error(err);
                }
            };
            fetchEmployee();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            if (isEditMode) {
                await axios.put(`${API_URL}/${id}`, formData);
            } else {
                await axios.post(API_URL, formData);
            }
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.details || err.response?.data?.error || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <div className="header">
                <h1 className="header-title">
                    {isEditMode ? 'Edit Employee Record' : 'Add New Employee'}
                </h1>
            </div>

            <div className="content-box">
                {error && <div style={{padding: '1rem', background: '#fee2e2', color: '#991b1b', borderRadius: '8px', marginBottom: '1.5rem'}}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={{display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', alignItems: 'center'}}>
                        <UserCircle size={64} color="var(--primary)" />
                        <div>
                            <h3 style={{marginBottom: '0'}}>Basic Details</h3>
                            <p style={{margin: '0'}}>Fill in the employee information below.</p>
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
                    </div>

                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
                        <div className="form-group">
                            <label className="form-label">Position / Role</label>
                            <input type="text" className="form-control" name="position" value={formData.position} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Department</label>
                            <input type="text" className="form-control" name="department" value={formData.department} onChange={handleChange} required />
                        </div>
                    </div>

                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
                        <div className="form-group">
                            <label className="form-label">Base Salary ($)</label>
                            <input type="number" className="form-control" name="salary" value={formData.salary} onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Attendance Days (Current Month)</label>
                            <input type="number" className="form-control" name="attendance_days" value={formData.attendance_days} onChange={handleChange} required />
                        </div>
                    </div>

                    <div style={{marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end'}}>
                        <button type="button" className="btn btn-outline" onClick={() => navigate('/')}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            <Save size={18} /> {loading ? 'Saving...' : 'Save Record'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
