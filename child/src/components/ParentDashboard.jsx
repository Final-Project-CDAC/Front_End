import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const ParentDashboard = () => {
  const navigate = useNavigate();
  const [myChildren, setMyChildren] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const vaccineSchedule = [
    { month: 0, name: "BCG, Hep-B1, OPV0" },
    { month: 1.5, name: "DPT1, IPV1, Rotavirus1" },
    { month: 2.5, name: "DPT2, IPV2, Rotavirus2" },
    { month: 3.5, name: "DPT3, IPV3, Rotavirus3" },
    { month: 9, name: "Measles (MR-1), Vit A" },
    { month: 15, name: "MMR-2, Booster-1" },
  ];

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.setAttribute('data-theme', 'dark');
    }

    const fetchChildren = async () => {
        if (!currentUser?.email) return;
        try {
            const response = await api.get(`/children/parent/${currentUser.email}`);
            setMyChildren(response.data);
        } catch (error) {
            console.error("Failed to load children", error);
        }
    };
    fetchChildren();

  }, [currentUser?.email]);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.body.setAttribute('data-theme', newMode ? 'dark' : 'light');
    localStorage.setItem('theme', newMode ? 'dark' : 'light'); 
  };

  const getChildStatus = (child) => {
    const taken = child.vaccinesTaken || [];
    const nextDue = vaccineSchedule.find(v => 
        v.month <= child.ageMonths && !taken.includes(v.name)
    );

    if (nextDue) {
        return { status: "Action Required", message: `Due Now: ${nextDue.name}`, color: "warning", icon: "⚠️" };
    }
    const upcoming = vaccineSchedule.find(v => v.month > child.ageMonths);
    if (upcoming) {
        return { status: "On Track", message: `Next: ${upcoming.name}`, color: "info", icon: "📅" };
    }
    return { status: "All Clear", message: "Fully Vaccinated!", color: "success", icon: "✅" };
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>Family Health Portal</h2>
          <p className="text-muted small">Welcome back, {currentUser?.name}</p>
        </div>
        <div className="d-flex gap-2">
            <button className="btn btn-primary rounded-pill px-4 shadow-sm" onClick={() => navigate('/add-child')}>➕ Add New Child</button>
            <button onClick={toggleTheme} className="btn btn-outline-secondary rounded-pill px-4 shadow-sm">{darkMode ? '☀️ Light' : '🌙 Dark'}</button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
            <h5 className="fw-bold mb-4 text-muted small uppercase">My Children</h5>
            {myChildren.length > 0 ? (
                <div className="row g-4">
                    {myChildren.map((child, index) => {
                        const info = getChildStatus(child);
                        return (
                            <div className="col-md-6" key={index}>
                                <div className="premium-card p-4 h-100 position-relative overflow-hidden" style={{ borderLeft: `5px solid var(--bs-${info.color})` }}>
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <div className="d-flex align-items-center">
                                            <div className="rounded-circle bg-light d-flex align-items-center justify-content-center shadow-sm me-3 fw-bold" style={{ width: '50px', height: '50px', fontSize: '1.2rem', color: 'var(--primary-plum)' }}>
                                                {child.firstName.charAt(0)}
                                            </div>
                                            <div>
                                                <h5 className="fw-bold mb-0">{child.firstName} {child.lastName}</h5>
                                                <span className="badge bg-light text-dark border mt-1">Age: {child.ageMonths} Months</span>
                                            </div>
                                        </div>
                                        <span className="h3 mb-0">{info.icon}</span>
                                    </div>
                                    <div className={`alert alert-${info.color} border-0 rounded-3 mb-3`}>
                                        <small className="fw-bold d-block text-uppercase mb-1">{info.status}</small>
                                        <span className="fw-bold">{info.message}</span>
                                    </div>
                                    <div className="d-grid">
                                        {/* --- FIX IS HERE: Changed /records to /vaccination-records --- */}
                                        <button className="btn btn-outline-primary rounded-pill btn-sm fw-bold" 
                                            onClick={() => navigate('/vaccination-records')}>
                                            View Full History &rarr;
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="premium-card p-5 text-center">
                    <h4>No Children Added Yet</h4>
                    <button className="btn btn-primary rounded-pill px-5 mt-3" onClick={() => navigate('/add-child')}>Add Child Now</button>
                </div>
            )}
        </div>
        <div className="col-lg-4">
            {/* Keeping the reference schedule section... */}
            <div className="premium-card p-4">
                <h5 className="fw-bold mb-3">Quick Reference</h5>
                <p className="text-muted small">Standard immunization schedule.</p>
                {/* List items... */}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;