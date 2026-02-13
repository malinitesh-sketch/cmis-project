import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <header className="header">
        <div className="container header-content">
          <h2>College Management System</h2>
          <nav className="nav-links">
            <Link to="/" className="nav-link active">Dashboard</Link>
            <Link to="/marks" className="nav-link">Marks</Link>
            <Link to="/courses" className="nav-link">Courses</Link>
            <Link to="/fees" className="nav-link">Fees</Link>
            <span style={{ marginLeft: '16px' }}>Welcome, {user?.email}</span>
            <button onClick={logout} className="btn btn-secondary" style={{ marginLeft: '16px', padding: '8px 16px' }}>
              Logout
            </button>
          </nav>
        </div>
      </header>

      <main className="container" style={{ marginTop: '32px' }}>
        <h1 className="page-title">Dashboard</h1>
        
        <div className="dashboard-grid">
          <div className="card dashboard-card">
            <h3>Student Marks</h3>
            <p>View and search student marks</p>
            <Link to="/marks" className="btn btn-primary" style={{ marginTop: '16px' }}>
              View Marks
            </Link>
          </div>

          <div className="card dashboard-card">
            <h3>Course Details</h3>
            <p>View all courses and particulars</p>
            <Link to="/courses" className="btn btn-primary" style={{ marginTop: '16px' }}>
              View Courses
            </Link>
          </div>

          <div className="card dashboard-card">
            <h3>Fees Details</h3>
            <p>View fee paid, balance due</p>
            <Link to="/fees" className="btn btn-primary" style={{ marginTop: '16px' }}>
              View Fees
            </Link>
          </div>
        </div>

        <div className="card" style={{ marginTop: '32px' }}>
          <h3>User Information</h3>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> {user?.role}</p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
