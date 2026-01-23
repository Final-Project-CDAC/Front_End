import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const userRole = localStorage.getItem("userRole");
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");
  const userName = currentUser?.name || "User";

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userRole");
    navigate('/login');
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="container-fluid">
          <Link className="navbar-brand" to={userRole === 'ADMIN' ? "/dashboard" : "/parent-dashboard"}>💉 Child Vaccination System</Link>
          <div className="collapse navbar-collapse justify-content-end">
            <ul className="navbar-nav align-items-center">
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle text-white fw-bold" href="#" role="button" data-bs-toggle="dropdown">👤 {userName}</a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to="/profile">Edit Profile</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container-fluid flex-grow-1">
        <div className="row h-100">
          <div className="col-md-2 bg-white border-end py-3" style={{minHeight: 'calc(100vh - 56px)'}}>
            <Link to={userRole === 'ADMIN' ? "/dashboard" : "/parent-dashboard"} className={`sidebar-link ${isActive('/dashboard') || isActive('/parent-dashboard')}`}>📊 Dashboard</Link>
            
            {userRole === 'ADMIN' && (
              <>
                <Link to="/users" className={`sidebar-link ${isActive('/users')}`}>👥 Manage Users</Link>
                {/* FIXED LINK HERE */}
                <Link to="/records" className={`sidebar-link ${isActive('/vaccination-records')}`}>💉 Vaccination Records</Link>
                <Link to="/reports" className={`sidebar-link ${isActive('/reports')}`}>📈 Reports</Link>
              </>
            )}
            
            <Link to="/add-child" className={`sidebar-link ${isActive('/add-child')}`}>➕ Add Child</Link>
            <Link to="/vaccine-schedule" className={`sidebar-link ${isActive('/vaccine-schedule')}`}>📅 Vaccine Schedule</Link>
            <Link to="/announcements" className={`sidebar-link ${isActive('/announcements')}`}>📢 Announcements</Link>
          </div>
          <div className="col-md-10 p-4">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Layout;