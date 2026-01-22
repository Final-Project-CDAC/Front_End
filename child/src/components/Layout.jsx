import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container-fluid">
          <Link className="navbar-brand" to="/dashboard">💉 Child Vaccination System</Link>
          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav">
              <li className="nav-item"><span className="nav-link" style={{cursor:'pointer'}}>🔔 Alerts (5)</span></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">👤 Admin</a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><button className="dropdown-item" onClick={() => navigate('/login')}>Logout</button></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          {/* Sidebar */}
          <div className="col-md-2 bg-white border-end py-3" style={{minHeight: 'calc(100vh - 56px)'}}>
            <Link to="/dashboard" className={`sidebar-link ${isActive('/dashboard')}`}>📊 Dashboard</Link>
            <Link to="/users" className={`sidebar-link ${isActive('/users')}`}>👥 Manage Users</Link>
            <Link to="/add-child" className={`sidebar-link ${isActive('/add-child')}`}>➕ Add Child</Link>
            <Link to="/records" className={`sidebar-link ${isActive('/records')}`}>💉 Vaccination Records</Link>
            <Link to="/vaccine-schedule" className={`sidebar-link ${isActive('/vaccine-schedule')}`}>📅 Vaccine Schedule</Link>
            <Link to="/reports" className={`sidebar-link ${isActive('/reports')}`}>📈 Reports</Link>
            <Link to="/announcements" className={`sidebar-link ${isActive('/announcements')}`}>📢 Announcements</Link>
          </div>
          {/* Main Content */}
          <div className="col-md-10 p-4">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;