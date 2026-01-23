import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const AdminDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [stats, setStats] = useState({
    users: 0,
    children: 0,
    vaccinesGiven: 0,
    overdueCount: 0
  });
  const [overdueList, setOverdueList] = useState([]);

  // Standard Schedule to check for Overdue Status
  const vaccineSchedule = [
    { month: 0, name: "BCG, Hep-B1" },
    { month: 1.5, name: "DPT1, IPV1" },
    { month: 2.5, name: "DPT2, IPV2" },
    { month: 3.5, name: "DPT3, IPV3" },
    { month: 9, name: "Measles (MR-1)" },
    { month: 15, name: "MMR-2" },
  ];

  useEffect(() => {
    const fetchData = async () => {
        try {
            // 1. Fetch Data from Backend API
            const [usersRes, childrenRes] = await Promise.all([
                api.get('/users'),
                api.get('/children')
            ]);

            const users = usersRes.data;
            const children = childrenRes.data;

            // 2. Calculate "Vaccines Done"
            const totalVaccines = children.reduce((acc, child) => {
                return acc + (child.vaccinesTaken ? child.vaccinesTaken.length : 0);
            }, 0);

            // 3. Identify Overdue Children
            const overdue = [];
            children.forEach(child => {
                const taken = child.vaccinesTaken || [];
                
                const missing = vaccineSchedule.find(v => 
                    v.month <= child.ageMonths && !taken.some(t => t.includes(v.name.split(',')[0]))
                );

                if (missing) {
                    overdue.push({
                        childName: `${child.firstName} ${child.lastName}`,
                        parentEmail: child.parentEmail,
                        vaccine: missing.name,
                        age: child.ageMonths
                    });
                }
            });

            setOverdueList(overdue);
            setStats({
                users: users.length,
                children: children.length,
                vaccinesGiven: totalVaccines,
                overdueCount: overdue.length
            });

        } catch (error) {
            console.error("Dashboard Load Error", error);
            // Optional: toast.error("Failed to load dashboard data");
        }
    };

    fetchData();
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  const sendAlert = (parentEmail, vaccine) => {
    toast.info(`📢 Notification Sent to ${parentEmail}:\n"Urgent: Your child is due for ${vaccine}."`);
  };

  return (
    <div className="container-fluid py-4">
      {/* Header with Dark Mode Toggle */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>Admin Portal</h2>
          <p className="text-muted small">ChildVC Healthcare Management</p>
        </div>
        <button onClick={toggleTheme} className="btn btn-outline-secondary rounded-pill px-4">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Dynamic Stat Widgets */}
      <div className="row g-4 mb-5">
        {[
          { label: 'Total Users', val: stats.users, icon: '👥', color: '#6366f1' },
          { label: 'Total Children', val: stats.children, icon: '👶', color: '#10b981' },
          { label: 'Vaccines Done', val: stats.vaccinesGiven, icon: '💉', color: '#f43f5e' },
          { label: 'Overdue Alerts', val: stats.overdueCount, icon: '⚠️', color: '#f59e0b' }
        ].map((stat, i) => (
          <div className="col-md-3" key={i}>
            <div className="premium-card p-4 d-flex align-items-center">
              <div className="rounded-circle p-3 me-3" style={{ background: `${stat.color}15`, color: stat.color, fontSize: '1.5rem' }}>
                {stat.icon}
              </div>
              <div>
                <h3 className="fw-bold mb-0">{stat.val}</h3>
                <p className="text-muted small mb-0 uppercase fw-bold" style={{ letterSpacing: '1px' }}>{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Dynamic Overdue Table */}
        <div className="col-lg-8">
          <div className="premium-card p-4">
            <h5 className="fw-bold mb-4">Overdue Vaccinations</h5>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr className="text-muted small uppercase">
                    <th>Child Name</th>
                    <th>Parent Email</th>
                    <th>Missing Vaccine</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {overdueList.length > 0 ? (
                    overdueList.map((item, index) => (
                        <tr key={index} className="border-bottom" style={{ background: 'rgba(244, 63, 94, 0.03)' }}>
                            <td className="fw-bold py-3">{item.childName}</td>
                            <td className="small text-muted">{item.parentEmail}</td>
                            <td><span className="badge rounded-pill bg-danger">{item.vaccine}</span></td>
                            <td>
                                <button 
                                    className="btn btn-sm text-white px-4 rounded-pill" 
                                    style={{ background: '#8e2157' }}
                                    onClick={() => sendAlert(item.parentEmail, item.vaccine)}>
                                    Alert
                                </button>
                            </td>
                        </tr>
                    ))
                  ) : (
                    <tr>
                        <td colSpan="4" className="text-center py-4 text-success fw-bold">
                            ✅ No Overdue Vaccinations! Great job.
                        </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Action Center (Restored Original UI) */}
        <div className="col-lg-4">
          <div className="premium-card p-4 h-100" style={{ border: '1px solid rgba(142, 33, 87, 0.1)' }}>
            <h5 className="fw-bold mb-4 text-center">Centers of Excellence</h5>
            <div className="d-grid gap-3">
              <Link to="/announcements" className="btn py-3 rounded-pill shadow-sm text-white fw-bold" 
                style={{ background: 'linear-gradient(90deg, #8e2157, #d63384)', border: 'none' }}>
                📢 Announcements
              </Link>
              <Link to="/add-child" className="btn py-3 rounded-pill shadow-sm text-white fw-bold" 
                style={{ background: 'linear-gradient(90deg, #1098ad, #0dcaf0)', border: 'none' }}>
                ➕ Register Child
              </Link>
              <Link to="/users" className="btn py-3 rounded-pill shadow-sm text-white fw-bold" 
                style={{ background: 'linear-gradient(90deg, #2d3748, #4a5568)', border: 'none' }}>
                👥 Manage Users
              </Link>
            </div>
            
            <div className="mt-5 p-3 rounded-4" style={{ background: 'rgba(142, 33, 87, 0.05)' }}>
              <p className="small fw-bold text-center mb-0" style={{ color: '#8e2157' }}>
                📞 24/7 Helpline: 080 6801 6801
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;