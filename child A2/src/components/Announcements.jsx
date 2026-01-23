import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const Announcements = () => {
  const navigate = useNavigate();
  const [announcements, setAnnouncements] = useState([]);
  const userRole = localStorage.getItem("userRole");

  const fetchAnnouncements = async () => {
      try {
          const response = await api.get('/announcements');
          setAnnouncements(response.data);
      } catch (error) {
          toast.error("Could not load announcements.");
      }
  };

  useEffect(() => {
      fetchAnnouncements();
  }, []);

  const deleteAnnouncement = async (id) => {
    if (window.confirm("Remove this advisory?")) {
      try {
          await api.delete(`/announcements/${id}`);
          toast.info("Advisory Removed.");
          fetchAnnouncements(); // Refresh list
      } catch (error) {
          toast.error("Failed to delete.");
      }
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>Health Advisories</h2>
        </div>
        {userRole === 'ADMIN' && (
          <button 
            className="btn text-white rounded-pill px-4 shadow-sm fw-bold border-0" 
            style={{ background: 'var(--primary-plum)' }}
            onClick={() => navigate('/create-announcement')}>
            📢 New Advisory
          </button>
        )}
      </div>

      <div className="row g-4">
        {announcements.length > 0 ? (
          announcements.map((item) => (
            <div className="col-12" key={item.id}>
              <div className="premium-card p-4 border-0 shadow-sm position-relative overflow-hidden">
                <div 
                  className="position-absolute top-0 start-0 h-100" 
                  style={{ 
                    width: '6px', 
                    background: item.priority === 'Critical' ? '#dc3545' : item.priority === 'High' ? '#fd7e14' : 'var(--primary-plum)' 
                  }}
                ></div>
                
                <div className="d-flex justify-content-between align-items-start ps-3">
                  <div className="flex-grow-1">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <span className="badge rounded-pill bg-light text-dark border">
                        📅 {item.date}
                      </span>
                      {item.priority !== 'Normal' && (
                        <span className={`badge rounded-pill px-3 ${item.priority === 'Critical' ? 'bg-danger' : 'bg-warning text-dark'}`}>
                          {item.priority} Priority
                        </span>
                      )}
                    </div>
                    <h5 className="fw-bold mb-3">{item.title}</h5>
                    <p className="text-muted mb-0" style={{ whiteSpace: 'pre-wrap' }}>{item.message}</p>
                  </div>
                  
                  {userRole === 'ADMIN' && (
                    <button 
                      className="btn btn-sm btn-outline-danger rounded-circle ms-3" 
                      onClick={() => deleteAnnouncement(item.id)}>
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5 text-muted">No active announcements.</div>
        )}
      </div>
    </div>
  );
};

export default Announcements;