import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Course } from '../types';

const Courses = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await api.get('/courses');
      if (response.data.success) {
        setCourses(response.data.data || []);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch courses');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header className="header">
        <div className="container header-content">
          <h2>College Management System</h2>
          <nav className="nav-links">
            <Link to="/" className="nav-link">Dashboard</Link>
            <Link to="/marks" className="nav-link">Marks</Link>
            <Link to="/courses" className="nav-link active">Courses</Link>
            <Link to="/fees" className="nav-link">Fees</Link>
          </nav>
        </div>
      </header>

      <main className="container" style={{ marginTop: '32px' }}>
        <h1 className="page-title">Course Details</h1>

        {error && <div className="error">{error}</div>}

        {loading ? (
          <div className="loading">Loading courses...</div>
        ) : courses.length === 0 ? (
          <div className="card">
            <div className="loading">No courses found</div>
          </div>
        ) : (
          <div className="dashboard-grid">
            {courses.map((course) => (
              <div key={course.id} className="card">
                <h3 style={{ marginBottom: '8px' }}>{course.name}</h3>
                <p><strong>Code:</strong> {course.code}</p>
                <p><strong>Duration:</strong> {course.duration}</p>
                <p><strong>Department:</strong> {course.department}</p>
                <p><strong>Fees:</strong> ${course.fees}</p>
                <p style={{ marginTop: '16px' }}>{course.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Courses;
