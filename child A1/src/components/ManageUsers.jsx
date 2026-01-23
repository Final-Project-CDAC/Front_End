import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ManageUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setUsers(JSON.parse(localStorage.getItem("parents")) || []);
  }, []);

  const handleDelete = (email) => {
    const updated = users.filter(u => u.email !== email);
    localStorage.setItem("parents", JSON.stringify(updated));
    setUsers(updated);
  };

  const toggleStatus = (email) => {
    const updated = users.map(u => u.email === email ? {...u, status: u.status === 'Active' ? 'Inactive' : 'Active'} : u);
    localStorage.setItem("parents", JSON.stringify(updated));
    setUsers(updated);
  };

  return (
    <div>
      <div className="d-flex justify-content-between mb-4">
        <h2>👥 Manage Users</h2>
        <button className="btn btn-primary" onClick={() => navigate('/add-user')}>➕ Add User</button>
      </div>
      <table className="table bg-white shadow-sm">
        <thead><tr><th>Name</th><th>Email</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>
          {users.map((u, i) => (
            <tr key={i}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td><button className={`btn btn-sm ${u.status === 'Inactive' ? 'btn-secondary' : 'btn-success'}`} onClick={() => toggleStatus(u.email)}>{u.status || 'Active'}</button></td>
              <td>
                <button className="btn btn-sm btn-info me-2">Edit</button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.email)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default ManageUsers;