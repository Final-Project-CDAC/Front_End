import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const admins = [
    { email: 'aryan@gmail.com', password: 'aryan', name: 'Aryan' },
    { email: 'harsh@gmail.com', password: 'harsh', name: 'Harsh' },
    { email: 'prath@gmail.com', password: 'prath', name: 'Prath' },
    { email: 'pooja@gmail.com', password: 'pooja', name: 'Pooja' }
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    const adminMatch = admins.find(a => a.email === formData.email && a.password === formData.password);
    
    if (adminMatch) {
      localStorage.setItem("userRole", "ADMIN");
      localStorage.setItem("currentUser", JSON.stringify(adminMatch));
      navigate('/dashboard');
      return;
    }

    const parents = JSON.parse(localStorage.getItem("parents")) || [];
    const parentMatch = parents.find(p => p.email === formData.email && p.password === formData.password);

    if (parentMatch) {
      localStorage.setItem("userRole", "PARENT");
      localStorage.setItem("currentUser", JSON.stringify(parentMatch));
      navigate('/parent-dashboard');
    } else {
      alert("Invalid Credentials!");
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="bg-white p-5 rounded shadow" style={{maxWidth: '400px', width: '100%'}}>
        <h2 className="text-center fw-bold mb-4">Login</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" required onChange={(e) => setFormData({...formData, email: e.target.value})}/>
          </div>
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" required onChange={(e) => setFormData({...formData, password: e.target.value})}/>
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
          <div className="text-center mt-3">
            <Link to="/register" className="text-decoration-none">Register New Account</Link>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Login;