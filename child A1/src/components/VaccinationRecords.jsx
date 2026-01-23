import React, { useState, useEffect } from 'react';

const VaccinationRecords = () => {
    const [records, setRecords] = useState([]);
    const userRole = localStorage.getItem("userRole");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    useEffect(() => {
        const allChildren = JSON.parse(localStorage.getItem("children")) || [];
        
        // Logic: Admin sees everyone, Parent sees only their children
        if (userRole === "ADMIN") {
            setRecords(allChildren);
        } else {
            const myChildren = allChildren.filter(c => c.parentEmail === currentUser?.email);
            setRecords(myChildren);
        }
    }, [userRole, currentUser?.email]);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>💉 Vaccination Records</h2>
                <button className="btn btn-primary">➕ Log New Vaccination</button>
            </div>
            
            <div className="card shadow-sm border-0">
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead className="table-light">
                                <tr>
                                    <th>Child Name</th>
                                    <th>DOB</th>
                                    <th>Gender</th>
                                    <th>Age (Months)</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.length > 0 ? (
                                    records.map((child, index) => (
                                        <tr key={index}>
                                            <td>{child.firstName} {child.lastName}</td>
                                            <td>{child.dob}</td>
                                            <td><span className="text-capitalize">{child.gender}</span></td>
                                            <td>{child.ageMonths} m</td>
                                            <td>
                                                <span className="badge bg-success">Active Schedule</span>
                                            </td>
                                            <td>
                                                <button className="btn btn-sm btn-outline-primary">View Timeline</button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-4 text-muted">
                                            No records found. Please add a child to see details.
                                        </td>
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

export default VaccinationRecords;