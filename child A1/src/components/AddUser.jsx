import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddUser = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState({ name: '', email: '', role: 'PARENT', status: 'Active' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const existing = JSON.parse(localStorage.getItem("parents")) || [];
    existing.push(userData);
    localStorage.setItem("parents", JSON.stringify(existing));
    alert("User Created Successfully");
    navigate('/users');
  };

  return (
    <div className="card p-4">
      <h3>➕ Create New User</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" className="form-control" onChange={(e) => setUserData({...userData, name: e.target.value})} required />
        </div>
        <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" onChange={(e) => setUserData({...userData, email: e.target.value})} required />
        </div>
        <div className="row">
            <div className="col-md-6 mb-3">
                <label className="form-label">Role</label>
                <select className="form-select" onChange={(e) => setUserData({...userData, role: e.target.value})}>
                    <option value="PARENT">Parent</option>
                    <option value="ADMIN">Admin</option>
                </select>
            </div>
            <div className="col-md-6 mb-3">
                <label className="form-label">Status</label>
                <select className="form-select" onChange={(e) => setUserData({...userData, status: e.target.value})}>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>
            </div>
        </div>
        <button type="submit" className="btn btn-primary">Create User</button>
      </form>
    </div>
  );
};
export default AddUser;