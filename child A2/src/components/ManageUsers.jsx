import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const ManageUsers = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (error) {
      toast.error("Failed to fetch users.");
    }
  };

  // Filter logic
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>👥 Manage Faculty & Parents</h2>
          <p className="text-muted small">Overview of all registered users</p>
        </div>
        <button className="btn text-white rounded-pill px-4 shadow-sm" 
          style={{ background: 'var(--primary-plum)' }} 
          onClick={() => navigate('/add-user')}>
          ➕ Add User
        </button>
      </div>

      <div className="premium-card p-4 border-0 shadow-sm mb-4">
        <input 
          type="text" 
          className="form-control rounded-pill bg-light border-0 px-4 py-2"
          placeholder="🔍 Search by name or email..."
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="py-3 ps-4">User</th>
                  <th>Role</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th className="text-end pe-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center">
                          <div className="rounded-circle bg-light d-flex align-items-center justify-content-center me-3 fw-bold border" 
                               style={{ width: '40px', height: '40px', color: 'var(--primary-plum)' }}>
                            {user.name.charAt(0)}
                          </div>
                          <div>
                            <div className="fw-bold">{user.name}</div>
                            <div className="small text-muted">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`badge rounded-pill ${user.role === 'ADMIN' ? 'bg-dark' : 'bg-info text-dark'}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>{user.phone}</td>
                      <td>
                        <span className={`badge rounded-pill ${user.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <button 
                          className="btn btn-sm btn-outline-primary rounded-pill px-3"
                          onClick={() => navigate(`/edit-user/${user.email}`)}>
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">No users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;