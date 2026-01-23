import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const EditUser = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', phone: '', role: 'PARENT', status: 'Active' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        // Since we didn't make a specific GET /users/{email} endpoint, 
        // we fetch all and find the one we need. 
        // (In a large app, you would make a specific endpoint)
        const response = await api.get('/users');
        const user = response.data.find(u => u.email === email);
        
        if (user) {
          setFormData({
            name: user.name,
            phone: user.phone,
            role: user.role,
            status: user.status
          });
        } else {
          toast.error("User not found");
          navigate('/users');
        }
        setLoading(false);
      } catch (error) {
        toast.error("Error loading user details");
        navigate('/users');
      }
    };
    loadUser();
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${email}`, formData);
      toast.success("User Updated Successfully!");
      navigate('/users');
    } catch (error) {
      toast.error("Failed to update user.");
    }
  };

  if (loading) return <div className="p-5 text-center">Loading...</div>;

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="premium-card p-5 shadow-lg border-0">
            <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-plum)' }}>Edit User Details</h3>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Email (Read Only)</label>
                <input type="email" className="form-control rounded-4 bg-light" value={email} disabled />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Full Name</label>
                <input 
                  type="text" 
                  className="form-control rounded-4 bg-light border-0"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required 
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-bold text-muted">Phone Number</label>
                <input 
                  type="text" 
                  className="form-control rounded-4 bg-light border-0"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  maxLength="10"
                  required 
                />
              </div>

              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Role</label>
                  <select 
                    className="form-select rounded-4 bg-light border-0"
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}>
                    <option value="PARENT">Parent</option>
                    <option value="ADMIN">Admin</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Status</label>
                  <select 
                    className="form-select rounded-4 bg-light border-0"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold" 
                  style={{ background: 'var(--primary-plum)', border: 'none' }}>
                  Save Changes
                </button>
                <button type="button" className="btn btn-outline-secondary w-100 rounded-pill fw-bold" 
                  onClick={() => navigate('/users')}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditUser;