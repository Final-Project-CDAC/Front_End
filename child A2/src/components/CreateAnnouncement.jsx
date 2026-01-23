import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const CreateAnnouncement = () => {
  const navigate = useNavigate();
  const [data, setData] = useState({ title: '', message: '', priority: 'Normal' });

  const handlePublish = async (e) => {
    e.preventDefault();
    try {
        await api.post('/announcements', data);
        toast.success("Advisory Published!");
        navigate('/announcements');
    } catch (error) {
        toast.error("Failed to publish.");
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="premium-card p-5 shadow-lg border-0">
            <h2 className="fw-bold mb-4" style={{ color: 'var(--primary-plum)' }}>Create Health Advisory</h2>
            <form onSubmit={handlePublish}>
              <div className="mb-4">
                <label className="form-label text-muted small fw-bold">Title</label>
                <input 
                  type="text" 
                  className="form-control form-control-lg rounded-4 bg-light border-0" 
                  required
                  onChange={(e) => setData({...data, title: e.target.value})} 
                />
              </div>

              <div className="mb-4">
                <label className="form-label text-muted small fw-bold">Priority</label>
                <select 
                  className="form-select form-select-lg rounded-4 bg-light border-0"
                  onChange={(e) => setData({...data, priority: e.target.value})}
                >
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="form-label text-muted small fw-bold">Message</label>
                <textarea 
                  className="form-control rounded-4 bg-light border-0" 
                  rows="5" 
                  required
                  onChange={(e) => setData({...data, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-lg w-100 text-white rounded-pill fw-bold" 
                style={{ background: 'var(--primary-plum)' }}>
                Publish
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAnnouncement;