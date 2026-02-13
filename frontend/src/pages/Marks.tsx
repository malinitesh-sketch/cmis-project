import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Marks as MarksType, Student } from '../types';

const Marks = () => {
  const [marks, setMarks] = useState<MarksType[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMarks();
    fetchStudents();
  }, []);

  const fetchMarks = async () => {
    try {
      const response = await api.get('/marks');
      if (response.data.success) {
        setMarks(response.data.data || []);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch marks');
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

  const filteredMarks = marks.filter((mark) => {
    const student = students.find(s => s.id === mark.studentId);
    const searchLower = searchTerm.toLowerCase();
    return (
      mark.studentId.toString().includes(searchLower) ||
      student?.email.toLowerCase().includes(searchLower) ||
      student?.firstName.toLowerCase().includes(searchLower) ||
      student?.lastName.toLowerCase().includes(searchLower) ||
      mark.subject.toLowerCase().includes(searchLower)
    );
  });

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
            <Link to="/marks" className="nav-link active">Marks</Link>
            <Link to="/courses" className="nav-link">Courses</Link>
            <Link to="/fees" className="nav-link">Fees</Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{ marginTop: '32px' }}>
        <h1 className="page-title">Student Marks Details</h1>

        {error && <div className="error">{error}</div>}

        <div className="card">
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Search by student ID, name, or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="loading">Loading marks...</div>
          ) : filteredMarks.length === 0 ? (
            <div className="loading">No marks found</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Student Name</th>
                  <th>Subject</th>
                  <th>Internal Marks</th>
                  <th>External Marks</th>
                  <th>Total Marks</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                {filteredMarks.map((mark) => (
                  <tr key={mark.id}>
                    <td>{mark.studentId}</td>
                    <td>{getStudentName(mark.studentId)}</td>
                    <td>{mark.subject}</td>
                    <td>{mark.internalMarks}</td>
                    <td>{mark.externalMarks}</td>
                    <td>{mark.totalMarks}</td>
                    <td>{mark.grade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
};

export default Marks;
