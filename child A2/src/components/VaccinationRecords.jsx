import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify'; 
import api from '../services/api';

const VaccinationRecords = () => {
    const navigate = useNavigate();
    const [records, setRecords] = useState([]); // Initialize as empty array
    const [loading, setLoading] = useState(true);
    
    // Safely get user data (prevents crash if null)
    const userRole = localStorage.getItem("userRole");
    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "{}");

    // Standard Vaccine Schedule
    const vaccineSchedule = [
        { month: 0, name: "BCG, Hep-B1, OPV0" },
        { month: 1.5, name: "DPT1, IPV1, Rotavirus1" },
        { month: 2.5, name: "DPT2, IPV2, Rotavirus2" },
        { month: 3.5, name: "DPT3, IPV3, Rotavirus3" },
        { month: 9, name: "Measles (MR-1), Vit A" },
        { month: 15, name: "MMR-2, Booster-1" },
    ];

    // 1. Fetch Data from Backend
    const fetchData = async () => {
        try {
            let response;
            if (userRole === "ADMIN") {
                response = await api.get('/children');
            } else if (currentUser?.email) {
                // Only call API if email exists
                response = await api.get(`/children/parent/${currentUser.email}`);
            } else {
                // If no user is logged in, stop loading
                setLoading(false);
                return;
            }

            // SAFETY FIX: Ensure we always set an array, even if backend sends null
            setRecords(Array.isArray(response.data) ? response.data : []);
            setLoading(false);
            
        } catch (error) {
            console.error("Error fetching records:", error);
            // Don't show toast on 404 (just means no kids found yet)
            setRecords([]); 
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [currentUser?.email]); 

    // 2. Calculate Status Logic
    const getVaccineStatus = (child) => {
        if (!child) return { status: "Unknown", color: "bg-secondary" };

        // Ensure vaccinesTaken is always an array
        const taken = Array.isArray(child.vaccinesTaken) ? child.vaccinesTaken : [];

        // Check which vaccine is due next
        const nextDue = vaccineSchedule.find(v => 
            v.month <= (child.ageMonths || 0) && 
            // Check if any part of the vaccine name is NOT in the taken list
            !taken.some(t => t.includes(v.name.split(',')[0])) 
        );

        if (!nextDue) {
            const upcoming = vaccineSchedule.find(v => v.month > (child.ageMonths || 0));
            if (upcoming) {
                return { 
                    status: "Upcoming", 
                    text: `Next: ${upcoming.name}`, 
                    color: "bg-info text-white" 
                };
            }
            return { 
                status: "Completed", 
                text: "All Vaccines Up to Date", 
                color: "bg-success text-white" 
            };
        }

        return { 
            status: "Due", 
            text: `Due: ${nextDue.name}`, 
            color: "bg-warning text-dark",
            vaccineName: nextDue.name
        };
    };

    // 3. Handle Vaccinate Action
    const handleVaccinate = async (childId, vaccineName) => {
        if (!window.confirm(`Mark '${vaccineName}' as completed?`)) return;

        try {
            await api.put(`/children/${childId}/vaccinate`, vaccineName, {
                headers: { 'Content-Type': 'text/plain' }
            });

            toast.success("Vaccination Logged Successfully!");
            fetchData(); // Refresh list

        } catch (error) {
            console.error(error);
            toast.error("Failed to update record.");
        }
    };

    if (loading) return (
        <div className="d-flex justify-content-center align-items-center min-vh-100">
            <div className="spinner-border text-primary" role="status"></div>
            <span className="ms-3 fw-bold text-muted">Loading Records...</span>
        </div>
    );

    return (
        <div className="container-fluid py-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>💉 Vaccination Records</h2>
                </div>
                {userRole === 'ADMIN' && (
                    <button className="btn text-white rounded-pill px-4 shadow-sm" 
                        style={{ background: 'var(--primary-plum)' }} 
                        onClick={() => navigate('/add-child')}>
                        ➕ Register New Child
                    </button>
                )}
            </div>
            
            <div className="card shadow-sm border-0">
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="py-3 ps-4">Child Name</th>
                                    <th>Parent Email</th>
                                    <th>Age (Months)</th>
                                    <th>Status</th>
                                    <th className="text-end pe-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* SAFETY CHECK: Check array length before mapping */}
                                {records && records.length > 0 ? (
                                    records.map((child) => {
                                        const status = getVaccineStatus(child);
                                        return (
                                            <tr key={child.id || Math.random()}>
                                                <td className="ps-4 fw-bold">
                                                    {child.firstName} {child.lastName}
                                                </td>
                                                <td className="small text-muted">{child.parentEmail}</td>
                                                <td>{child.ageMonths}</td>
                                                <td>
                                                    <span className={`badge ${status.color} p-2`}>
                                                        {status.text}
                                                    </span>
                                                </td>
                                                <td className="text-end pe-4">
                                                    {userRole === 'ADMIN' && status.status === "Due" && (
                                                        <button 
                                                            className="btn btn-sm btn-primary rounded-pill px-3 me-2"
                                                            onClick={() => handleVaccinate(child.id, status.vaccineName)}
                                                        >
                                                            💉 Vaccinate
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5 text-muted">
                                            No records found.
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