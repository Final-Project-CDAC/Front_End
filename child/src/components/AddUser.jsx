import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const AddUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '', 
    role: 'PARENT', 
    status: 'Active'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.phone.length !== 10) {
      toast.error("Phone number must be exactly 10 digits.");
      return;
    }

    try {
      await api.post('/users/register', formData);
      toast.success("New User Added Successfully!");
      navigate('/users'); 

    } catch (error) {
      const errorMsg = error.response?.data || "Failed to add user.";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="premium-card p-5 shadow-lg border-0">
            <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-plum)' }}>➕ Add New User</h3>
            {/* Removed text-muted, added opacity-75 for subtle but readable text */}
            <p className="mb-4" style={{ opacity: 0.8 }}>Register a new Faculty Member or Parent manually.</p>
            
            <form onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="mb-3">
                {/* REMOVED 'text-muted' class here and below */}
                <label className="form-label small fw-bold">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  className="form-control rounded-4 bg-light border-0"
                  placeholder="e.g. Dr Aryan Baghel"
                  onChange={handleChange}
                  required 
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label small fw-bold">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  className="form-control rounded-4 bg-light border-0"
                  placeholder="user@example.com"
                  onChange={handleChange}
                  required 
                />
              </div>

              {/* Phone */}
              <div className="mb-3">
                <label className="form-label small fw-bold">Phone Number</label>
                <input 
                  type="text" 
                  name="phone"
                  className="form-control rounded-4 bg-light border-0"
                  placeholder="9876543210"
                  maxLength="10"
                  onChange={handleChange}
                  required 
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label small fw-bold">Set Password</label>
                <input 
                  type="password" 
                  name="password"
                  className="form-control rounded-4 bg-light border-0"
                  placeholder="Create a strong password"
                  onChange={handleChange}
                  required 
                />
              </div>

              {/* Role & Status Selection */}
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Role</label>
                  <select 
                    name="role"
                    className="form-select rounded-4 bg-light border-0"
                    onChange={handleChange}>
                    <option value="PARENT">Parent</option>
                    <option value="ADMIN">Admin / Faculty</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Status</label>
                  <select 
                    name="status"
                    className="form-select rounded-4 bg-light border-0"
                    onChange={handleChange}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-primary w-100 rounded-pill fw-bold" 
                  style={{ background: 'var(--primary-plum)', border: 'none' }}>
                  Create User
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

export default AddUser;