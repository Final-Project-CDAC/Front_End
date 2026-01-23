import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; 
import api from '../services/api';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      toast.error("Please fill in all details correctly.");
      return;
    }

    if (formData.phone.length !== 10) {
      toast.error("Phone number must be exactly 10 digits.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      // Prepare payload (Backend expects: name, email, phone, password, role, status)
      const payload = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: "PARENT",
        status: "Active"
      };

      await api.post("/users/register", payload);

      toast.success("Registration Successful! Please Login.");
      navigate("/login");

    } catch (error) {
      // Backend returns 400 if email exists
      const errorMsg = error.response?.data || "Registration Failed. Email might already exist.";
      toast.error(errorMsg);
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <div className="bg-white p-5 rounded shadow" style={{ maxWidth: '500px', width: '100%' }}>
        <h2 className="text-center fw-bold mb-4">Create Parent Account</h2>
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" required onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          
          <div className="mb-3">
            <label className="form-label">Phone Number <span className="text-danger">*</span></label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Required for vaccine alerts"
              required 
              maxLength="10"
              pattern="\d*"
              value={formData.phone}
              onChange={(e) => {
                const re = /^[0-9\b]+$/;
                if (e.target.value === '' || re.test(e.target.value)) {
                    setFormData({...formData, phone: e.target.value});
                }
              }} 
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address <span className="text-danger">*</span></label>
            <input type="email" className="form-control" required onChange={(e) => setFormData({...formData, email: e.target.value})} />
          </div>
          
          <div className="row">
            <div className="col-md-6 mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" required onChange={(e) => setFormData({...formData, password: e.target.value})} />
            </div>
            <div className="col-md-6 mb-3">
                <label className="form-label">Confirm</label>
                <input type="password" className="form-control" required onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3">Register</button>
          <div className="text-center">
            <Link to="/login" className="text-decoration-none">Already have an account? Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;