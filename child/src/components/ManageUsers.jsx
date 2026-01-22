import React from 'react';

const ManageUsers = () => {
  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>👥 Manage Users</h2>
          <button className="btn btn-primary">➕ Add New User</button>
      </div>

      <div className="card">
          <div className="card-body">
              <div className="table-responsive">
                  <table className="table table-hover">
                      <thead className="table-light">
                          <tr>
                              <th>User ID</th><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th>
                          </tr>
                      </thead>
                      <tbody>
                          <tr><td>#U001</td><td>John Doe</td><td>john@email.com</td><td><span className="badge bg-primary">Parent</span></td><td><span className="badge bg-success">Active</span></td><td><button className="btn btn-sm btn-outline-info">View</button></td></tr>
                          <tr><td>#U002</td><td>Sarah Williams</td><td>sarah@email.com</td><td><span className="badge bg-primary">Parent</span></td><td><span className="badge bg-success">Active</span></td><td><button className="btn btn-sm btn-outline-info">View</button></td></tr>
                          <tr><td>#U005</td><td>Admin User</td><td>admin@vac.com</td><td><span className="badge bg-danger">Admin</span></td><td><span className="badge bg-success">Active</span></td><td><button className="btn btn-sm btn-outline-info">View</button></td></tr>
                      </tbody>
                  </table>
              </div>
          </div>
      </div>
    </div>
  );
};
export default ManageUsers;