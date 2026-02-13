import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Fees as FeesType, Student } from '../types';

const Fees = () => {
  const [fees, setFees] = useState<FeesType[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchFees();
    fetchStudents();
  }, []);

  const fetchFees = async () => {
    try {
      const response = await api.get('/fees');
      if (response.data.success) {
        setFees(response.data.data || []);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch fees');
    } finally {
      setLoading(false);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await api.get('/students');
      if (response.data.success) {
        setStudents(response.data.data || []);
      }
    } catch (err: any) {
      console.error('Failed to fetch students');
    }
  };

  const getStudentName = (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    return student ? `${student.firstName} ${student.lastName}` : 'Unknown';
  };

  return (
    <div>
      <header className="header">
        <div className="container header-content">
          <h2>College Management System</h2>
          <nav className="nav-links">
            <Link to="/" className="nav-link">Dashboard</Link>
            <Link to="/marks" className="nav-link">Marks</Link>
            <Link to="/courses" className="nav-link">Courses</Link>
            <Link to="/fees" className="nav-link active">Fees</Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{ marginTop: '32px' }}>
        <h1 className="page-title">Fees Details</h1>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading">Loading fees...</div>
        ) : fees.length === 0 ? (
          <div className="card">
            <div className="loading">No fee records found</div>
          </div>
        ) : (
          <div className="card">
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Total Fees</th>
                  <th>Paid Amount</th>
                  <th>Balance Due</th>
                  <th>Payment Date</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee) => (
                  <tr key={fee.id}>
                    <td>{fee.studentId}</td>
                    <td>{getStudentName(fee.studentId)}</td>
                    <td>${fee.totalFees}</td>
                    <td>${fee.paidAmount}</td>
                    <td style={{ color: fee.balanceDue > 0 ? '#EF4444' : '#10B981' }}>
                      ${fee.balanceDue}
                    </td>
                    <td>{new Date(fee.paymentDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
};

export default Fees;
