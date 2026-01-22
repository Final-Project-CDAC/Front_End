import React from 'react';

const VaccinationRecords = () => {
    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Vaccination Records</h2>
                <button className="btn btn-primary">➕ Add New Record</button>
            </div>
            
            <div className="card">
                <div className="card-body">
                    <table className="table table-hover">
                        <thead className="table-light">
                            <tr><th>Record ID</th><th>Child Name</th><th>Vaccine</th><th>Date</th><th>Status</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>#VR001</td><td>Emma Johnson</td><td>BCG</td><td>20 Mar 2023</td><td><span className="badge bg-success">Completed</span></td><td><button className="btn btn-sm btn-outline-primary">View</button></td></tr>
                            <tr><td>#VR004</td><td>Emma Johnson</td><td>DPT-1</td><td>15 Sep 2025</td><td><span className="badge bg-warning">Scheduled</span></td><td><button className="btn btn-sm btn-outline-primary">View</button></td></tr>
                            <tr><td>#VR008</td><td>Liam Johnson</td><td>MMR-2</td><td>20 Aug 2025</td><td><span className="badge bg-danger">Overdue</span></td><td><button className="btn btn-sm btn-outline-primary">Update</button></td></tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};
export default VaccinationRecords;