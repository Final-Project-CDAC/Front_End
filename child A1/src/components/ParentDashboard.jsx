import React from 'react';
import { Link } from 'react-router-dom';
import VaccineSchedule from './VaccineSchedule';

const ParentDashboard = () => {
  const children = JSON.parse(localStorage.getItem("children")) || [];
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const myChildren = children.filter(c => c.parentEmail === currentUser?.email);

  const getAutoVaccine = (age) => {
    if (age < 1) return "BCG, Hep-B, OPV-0";
    if (age < 2) return "OPV-1, Pentavalent-1";
    if (age < 4) return "OPV-2, Pentavalent-2";
    if (age < 9) return "MR-1, Vitamin A";
    return "DPT Booster";
  };

  return (
    <div>
      <h2 className="mb-4">Parent Dashboard</h2>
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card p-3 text-white bg-primary"><h3>{myChildren.length}</h3><p>Registered Children</p></div>
        </div>
        <div className="col-md-9">
          <div className="card p-3 border-danger">
            <h5 className="text-danger">⚠️ Overdue Vaccinations</h5>
            <table className="table table-sm">
              <thead><tr><th>Child</th><th>Recommended Vaccine</th><th>Status</th></tr></thead>
              <tbody>
                {myChildren.map((c, i) => (
                  <tr key={i}><td>{c.firstName}</td><td>{getAutoVaccine(c.ageMonths)}</td><td><span className="badge bg-warning text-dark">Upcoming</span></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-8"><VaccineSchedule /></div>
        <div className="col-md-4">
          <div className="card shadow-sm"><div className="card-body d-grid gap-2">
            <Link to="/add-child" className="btn btn-success">➕ Add Child</Link>
            <Link to="/announcements" className="btn btn-info text-white">📢 Announcements</Link>
          </div></div>
        </div>
      </div>
    </div>
  );
};
export default ParentDashboard;