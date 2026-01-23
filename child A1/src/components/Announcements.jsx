import React from 'react';
import { Link } from 'react-router-dom';

const Announcements = () => {
  const userRole = localStorage.getItem("userRole");

  return (
    <div>
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>📢 System Announcements</h2>
            {/* Logic: Only show Create button to Admin */}
            {userRole === 'ADMIN' && (
                <Link to="/create-announcement" className="btn btn-primary">
                    Create New Announcement
                </Link>
            )}
        </div>

        {[
            {title: "New COVID-19 Vaccine Guidelines", date: "Oct 22, 2025", badge: "New", type: "bg-danger", content: "The Ministry of Health has updated the COVID-19 vaccination guidelines for children aged 5-11 years."},
            {title: "Free Vaccination Camp", date: "Oct 20, 2025", badge: "Upcoming", type: "bg-info", content: "Free vaccination camp at Community Health Center from Nov 5-7, 2025."}
        ].map((item, idx) => (
            <div className="card mb-3 border-start border-4 border-primary shadow-sm" key={idx}>
                <div className="card-body">
                    <div className="d-flex justify-content-between">
                        <h5 className="card-title fw-bold">{item.title}</h5>
                        <span className={`badge ${item.type}`}>{item.badge}</span>
                    </div>
                    <p className="text-muted small mb-2">Posted by Admin - {item.date}</p>
                    <p className="card-text text-secondary">{item.content}</p>
                </div>
            </div>
        ))}
    </div>
  );
};

export default Announcements;