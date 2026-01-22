import React from 'react';
import { useNavigate } from 'react-router-dom';

const AddChild = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
      e.preventDefault();
      alert("Child Added Successfully!");
      navigate('/dashboard'); 
  };

  return (
    <div>
        <h2 className="mb-4">➕ Add New Child</h2>
        <div className="card">
            <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                    <h5 className="text-primary border-bottom pb-2 mb-3">👶 Basic Information</h5>
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">First Name *</label>
                            <input type="text" className="form-control" required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Last Name *</label>
                            <input type="text" className="form-control" required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Date of Birth *</label>
                            <input type="date" className="form-control" required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Gender *</label>
                            <select className="form-select" required>
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                            </select>
                        </div>
                    </div>

                    <h5 className="text-primary border-bottom pb-2 mb-3 mt-4">🏥 Health Information</h5>
                    <div className="mb-3">
                        <label className="form-label">Known Allergies</label>
                        <textarea className="form-control" rows="3" placeholder="List allergies..."></textarea>
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-4">
                        <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Add Child</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
};
export default AddChild;