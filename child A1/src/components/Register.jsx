import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const parents = JSON.parse(localStorage.getItem("parents")) || [];
    
    // Check if user already exists
    if(parents.find(p => p.email === formData.email)) {
        alert("Email already registered!");
        return;
    }

    // Force Role to PARENT and Status to Active
    const newParent = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      password: formData.password,
      role: "PARENT",
      status: "Active"
    };

    parents.push(newParent);
    localStorage.setItem("parents", JSON.stringify(parents));

    alert("Registration Successful! Please Login.");
    navigate("/login");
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
            <label className="form-label">Email Address</label>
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