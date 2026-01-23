import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const AddChild = () => {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    ageMonths: 0
  });

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  const handleDobChange = (e) => {
    const selectedDob = e.target.value;
    if (!selectedDob) return;

    const birthDate = new Date(selectedDob);
    const today = new Date();
    
    let months = (today.getFullYear() - birthDate.getFullYear()) * 12;
    months += today.getMonth() - birthDate.getMonth();

    if (today.getDate() < birthDate.getDate()) {
      months--;
    }

    const finalAge = months >= 0 ? months : 0;

    setFormData({
      ...formData,
      dob: selectedDob,
      ageMonths: finalAge
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const userRole = localStorage.getItem("userRole");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    try {
        const payload = { 
          ...formData, 
          parentEmail: currentUser?.email // Link child to parent
        };

        // Send to Backend
        await api.post("/children", payload);

        toast.success("Child Registered Successfully!");
        
        if (userRole === "ADMIN") {
          navigate('/dashboard');
        } else {
          navigate('/parent-dashboard');
        }
    } catch (error) {
        toast.error("Failed to register child.");
    }
  };

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>Register Child</h2>
          <p className="text-muted small">Kauvery Pediatrics Department</p>
        </div>
        <button onClick={toggleTheme} className="btn btn-outline-secondary rounded-pill px-4 shadow-sm">
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="premium-card p-5 shadow-lg border-0">
            <form onSubmit={handleSubmit}>
              <h5 className="fw-bold mb-4 uppercase small" style={{ color: 'var(--primary-plum)', letterSpacing: '1px' }}>
                👶 Pediatric Registration
              </h5>
              
              <div className="row g-4 mb-4">
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">First Name</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg rounded-4 bg-light border-0" 
                    required 
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})} 
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Last Name</label>
                  <input 
                    type="text" 
                    className="form-control form-control-lg rounded-4 bg-light border-0" 
                    required 
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})} 
                  />
                </div>
              </div>

              <div className="row g-4 mb-4">
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Date of Birth</label>
                  <input 
                    type="date" 
                    className="form-control form-control-lg rounded-4 bg-light border-0" 
                    required 
                    value={formData.dob}
                    onChange={handleDobChange}
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold text-muted">Calculated Age</label>
                  <div className="form-control form-control-lg rounded-4 bg-white border fw-bold text-center" 
                       style={{ color: 'var(--primary-plum)', border: '1px solid var(--primary-plum) !important' }}>
                    {formData.ageMonths} Months
                  </div>
                </div>
              </div>

              <div className="row g-4 mb-4">
                <div className="col-md-12">
                  <label className="form-label small fw-bold text-muted">Gender</label>
                  <select 
                    className="form-select form-select-lg rounded-4 bg-light border-0" 
                    required
                    onChange={(e) => setFormData({...formData, gender: e.target.value})}
                  >
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-3 mt-4">
                <button type="button" className="btn btn-link text-decoration-none text-muted fw-bold" onClick={() => navigate(-1)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-lg text-white rounded-pill shadow-sm px-5 fw-bold border-0" 
                  style={{ background: 'linear-gradient(90deg, #8e2157, #d63384)' }}>
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddChild;