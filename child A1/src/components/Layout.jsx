import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const userName = currentUser?.name || "User";

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container-fluid">
          <span className="navbar-brand">💉 Child Vaccination System</span>
          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav align-items-center">
              <li className="nav-item text-white me-3">Role: <strong>{userRole}</strong></li>
              <li className="nav-item dropdown">
                <button className="btn btn-link nav-link dropdown-toggle text-white border-0" data-bs-toggle="dropdown">
                  👤 {userName}
                </button>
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
          <div className="col-md-2 bg-white border-end py-3">
            <Link to={userRole === 'ADMIN' ? "/dashboard" : "/parent-dashboard"} className={`sidebar-link ${isActive('/dashboard') || isActive('/parent-dashboard') ? 'active' : ''}`}>📊 Dashboard</Link>
            {userRole === 'ADMIN' && (
              <>
                <Link to="/users" className={`sidebar-link ${isActive('/users')}`}>👥 Manage Users</Link>
                <Link to="/records" className={`sidebar-link ${isActive('/records')}`}>💉 Vaccination Records</Link>
                <Link to="/reports" className={`sidebar-link ${isActive('/reports')}`}>📈 Reports</Link>
              </>
            )}
            <Link to="/add-child" className={`sidebar-link ${isActive('/add-child')}`}>➕ Add Child</Link>
            <Link to="/vaccine-schedule" className={`sidebar-link ${isActive('/vaccine-schedule')}`}>📅 Vaccine Schedule</Link>
            <Link to="/announcements" className={`sidebar-link ${isActive('/announcements')}`}>📢 Announcements</Link>
          </div>
          <div className="col-md-10 p-4 bg-light">{children}</div>
        </div>
      </div>
    </div>
  );
};
export default Layout;