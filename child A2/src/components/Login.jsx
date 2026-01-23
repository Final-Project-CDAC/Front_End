import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    
    try {
      // 1. Send Credentials to Backend
      const response = await api.post("/users/login", formData);
      const user = response.data;

      // 2. Save Session
      localStorage.setItem("currentUser", JSON.stringify(user));
      localStorage.setItem("userRole", user.role);

      toast.success(`Welcome back, ${user.name}!`);

      // 3. Redirect based on Role
      if (user.role === "ADMIN") {
        navigate('/dashboard');
      } else {
        navigate('/parent-dashboard');
      }

    } catch (error) {
      console.error("Login Error", error);
      toast.error("Invalid Email or Password");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="bg-white p-5 rounded shadow" style={{maxWidth: '450px', width: '100%'}}>
        <div className="text-center mb-4">
          <div className="display-4 mb-2">💉</div>
          <h2 className="fw-bold">Child Vaccination</h2>
          <p className="text-muted">Login to your account</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" className="form-control form-control-lg" required onChange={(e) => setFormData({...formData, email: e.target.value})}/>
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control form-control-lg" required onChange={(e) => setFormData({...formData, password: e.target.value})}/>
          </div>
          <button type="submit" className="btn btn-primary w-100 mb-3" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', border: 'none'}}>Login</button>
          <div className="text-center">
            <Link to="/register" className="text-decoration-none fw-bold">Register New Account</Link>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;