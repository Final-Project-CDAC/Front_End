import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div>
      <h2 className="mb-4">Admin Dashboard</h2>
      <div className="row mb-4">
        {[
            {val: '245', text: 'Total Users', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'},
            {val: '432', text: 'Total Children', color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)'},
            {val: '1,248', text: 'Vaccinations Done', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'},
            {val: '34', text: 'Overdue Alerts', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}
        ].map((stat, idx) => (
            <div className="col-md-3" key={idx}>
                <div className="card p-3 text-white" style={{background: stat.color}}>
                    <h3>{stat.val}</h3>
                    <p className="mb-0">{stat.text}</p>
                </div>
            </div>
        ))}
      </div>
      
      <div className="row">
        <div className="col-md-8">
            <div className="card">
                <div className="card-header bg-white"><h5 className="mb-0">Overdue Vaccinations</h5></div>
                <div className="card-body">
                    <table className="table table-hover">
                        <thead><tr><th>Child</th><th>Parent</th><th>Vaccine</th><th>Days Overdue</th><th>Action</th></tr></thead>
                        <tbody>
                            <tr className="table-danger"><td>Oliver Smith</td><td>John Smith</td><td>MMR-2</td><td>69 days</td><td><button className="btn btn-sm btn-danger">Alert</button></td></tr>
                            <tr className="table-warning"><td>Ava Johnson</td><td>Mary Johnson</td><td>DPT-Booster</td><td>13 days</td><td><button className="btn btn-sm btn-warning">Alert</button></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div className="col-md-4">
             <div className="card">
                <div className="card-header bg-white"><h5 className="mb-0">Quick Actions</h5></div>
                <div className="card-body d-grid gap-2">
                    <Link to="/create-announcement" className="btn btn-primary">📢 Create Announcement</Link>
                    <Link to="/add-child" className="btn btn-success">➕ Add Child</Link>
                    <Link to="/users" className="btn btn-info text-white">👥 Manage Users</Link>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;