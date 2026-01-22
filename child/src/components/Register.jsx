import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    alert("Registration Successful! Please Login.");
    navigate('/login');
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
      <div className="bg-white p-5 rounded shadow" style={{maxWidth: '600px', width: '100%'}}>
        <div className="text-center mb-4">
          <div className="display-4 mb-2">💉</div>
          <h2 className="fw-bold">Create Account</h2>
          <p className="text-muted">Register as a parent</p>
        </div>
        <form onSubmit={handleRegister}>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" required />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="form-label">Phone Number</label>
                    <input type="tel" className="form-control" required />
                </div>
            </div>
            <div className="mb-3">
                <label className="form-label">Email Address</label>
                <input type="email" className="form-control" required />
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" required />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" required />
                </div>
            </div>
            <button type="submit" className="btn w-100 text-white mb-3" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>Register</button>
            <div className="text-center">
                <p>Already have an account? <Link to="/login" className="fw-bold text-decoration-none">Login</Link></p>
            </div>
        </form>
      </div>
    </div>
  );
};
export default Register;