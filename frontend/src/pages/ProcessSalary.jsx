import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, CheckCircle, FileText } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/employees';

export default function ProcessSalary() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProcessing = async () => {
            try {
                const res = await axios.get(`${API_URL}/${id}/process`);
                setData(res.data);
            } catch (err) {
                setError(err.response?.data?.error || 'Failed to process data');
            } finally {
                setLoading(false);
            }
        };
        fetchProcessing();
    }, [id]);

    if (loading) return <div className="container">Processing records...</div>;
    if (error) return <div className="container" style={{color: 'red'}}>{error}</div>;
    if (!data) return null;

    const { employee, processingDetails } = data;

    return (
        <div>
            <div className="header">
                <div>
                    <h1 className="header-title">Payroll Processing</h1>
                    <p style={{margin: 0}}>Computation sheet for Employee ID: {employee.id}</p>
                </div>
                <button onClick={() => navigate('/')} className="btn btn-outline">
                    <ArrowLeft size={18} /> Back to Directory
                </button>
            </div>

            <div className="payslip-card">
                <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                    <FileText size={48} color="var(--primary)" style={{marginBottom: '1rem'}} />
                    <h2 style={{marginBottom: '0.5rem'}}>{employee.name}</h2>
                    <p className="text-muted">{employee.position} &bull; {employee.department}</p>
                </div>

                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '1rem', borderRadius: '8px', marginBottom: '2rem'}}>
                    <div>
                        <span style={{fontSize: '0.875rem', color: 'var(--text-muted)'}}>Computed Grade</span>
                        <div style={{marginTop: '0.25rem'}}>
                            <span className={`grade-badge grade-${processingDetails.grade}`}>
                                {processingDetails.grade}
                            </span>
                        </div>
                    </div>
                    <div style={{textAlign: 'right'}}>
                        <span style={{fontSize: '0.875rem', color: 'var(--text-muted)'}}>Attendance Status</span>
                        <div style={{marginTop: '0.25rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                            {processingDetails.attendanceDays > 15 ? <CheckCircle size={18} color="var(--secondary)" /> : null}
                            {processingDetails.attendanceDays} Days
                        </div>
                    </div>
                </div>

                <div>
                    <h3 style={{fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em'}}>Calculation Details</h3>
                    
                    <div className="payslip-row">
                        <span>Base Salary</span>
                        <span>${Number(processingDetails.baseSalary).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                    </div>
                    <div className="payslip-row">
                        <span>Attendance Bonus / Deduction</span>
                        <span style={{color: processingDetails.computedBonus >= 0 ? 'var(--secondary)' : 'var(--danger)'}}>
                            {processingDetails.computedBonus >= 0 ? '+' : '-'}${Math.abs(processingDetails.computedBonus).toLocaleString(undefined, {minimumFractionDigits: 2})}
                        </span>
                    </div>
                    
                    <div className="payslip-row total">
                        <span style={{color: 'var(--primary)'}}>Net Payscale</span>
                        <span style={{color: 'var(--primary)'}}>${Number(processingDetails.netPayscale).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                    </div>
                </div>

                <div style={{marginTop: '3rem', textAlign: 'center'}}>
                    <button className="btn btn-primary" onClick={() => alert('Record successfully finalized and sent to billing.')}>
                        Generate Official Bill
                    </button>
                </div>
            </div>
        </div>
    );
}
