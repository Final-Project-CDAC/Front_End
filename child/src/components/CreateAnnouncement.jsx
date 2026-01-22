import React from 'react';
import { useNavigate } from 'react-router-dom';

const CreateAnnouncement = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Announcement Published Successfully!");
    navigate('/announcements');
  };

  return (
    <div>
        <h2 className="mb-4">📢 Create New Announcement</h2>
        <div className="card">
            <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="form-label fw-bold">Title *</label>
                        <input type="text" className="form-control" placeholder="Enter title" required />
                    </div>
                    <div className="mb-4">
                        <label className="form-label fw-bold">Message *</label>
                        <textarea className="form-control" rows="5" placeholder="Enter message..." required></textarea>
                    </div>
                    <div className="row mb-4">
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Priority</label>
                            <select className="form-select"><option>Normal</option><option>Urgent</option></select>
                        </div>
                        <div className="col-md-6">
                            <label className="form-label fw-bold">Category</label>
                            <select className="form-select"><option>General</option><option>Health Advisory</option></select>
                        </div>
                    </div>
                    <div className="d-flex justify-content-end gap-2">
                        <button type="button" className="btn btn-secondary" onClick={() => navigate('/announcements')}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Publish</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
};
export default CreateAnnouncement;