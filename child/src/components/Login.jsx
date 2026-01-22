import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login logic here
    console.log('Logging in with:', formData);
    navigate('/dashboard');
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
            <input type="email" name="email" className="form-control form-control-lg" required onChange={handleChange}/>
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-control form-control-lg" required onChange={handleChange}/>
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