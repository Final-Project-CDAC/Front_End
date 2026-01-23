import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Reports = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [stats, setStats] = useState({ totalChildren: 0, coverageData: [] });

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  useEffect(() => {
    const fetchStats = async () => {
        try {
            const response = await api.get('/children');
            const children = response.data;
            const total = children.length;

            // Basic calculation logic
            const calculateRate = (vaccineName) => {
                if (total === 0) return 0;
                const vaccinated = children.filter(c => c.vaccinesTaken && c.vaccinesTaken.some(v => v.includes(vaccineName))).length;
                return Math.floor((vaccinated / total) * 100);
            };

            const data = [
                { vaccine: "BCG", eligible: total, vaccinated: calculateRate("BCG"), rate: calculateRate("BCG"), color: "#10b981" },
                { vaccine: "Pentavalent-1", eligible: total, vaccinated: calculateRate("DPT1"), rate: calculateRate("DPT1"), color: "#6366f1" },
                { vaccine: "Rotavirus-1", eligible: total, vaccinated: calculateRate("Rotavirus1"), rate: calculateRate("Rotavirus1"), color: "#8e2157" },
                { vaccine: "MMR-1", eligible: total, vaccinated: calculateRate("Measles"), rate: calculateRate("Measles"), color: "#f59e0b" }
            ];

            setStats({ totalChildren: total, coverageData: data });

        } catch (error) {
            console.error(error);
        }
    };
    fetchStats();
  }, []);

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>Vaccination Reports & Analytics</h2>
          <p className="text-muted small">System-wide Immunization Coverage Analysis</p>
        </div>
        <button onClick={toggleTheme} className="btn btn-outline-secondary rounded-pill px-4 shadow-sm">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="premium-card p-4 text-center border-0 shadow-sm">
            <h1 className="fw-bold" style={{ color: '#10b981' }}>
                {stats.coverageData.length > 0 ? stats.coverageData[0].rate : 0}%
            </h1>
            <p className="text-muted small uppercase fw-bold mb-0">Base Coverage Rate (BCG)</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="premium-card p-4 text-center border-0 shadow-sm">
            <h1 className="fw-bold" style={{ color: 'var(--primary-plum)' }}>{stats.totalChildren}</h1>
            <p className="text-muted small uppercase fw-bold mb-0">Total Eligible Children</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="premium-card p-4 text-center border-0 shadow-sm">
            <h1 className="fw-bold" style={{ color: '#f59e0b' }}>34</h1>
            <p className="text-muted small uppercase fw-bold mb-0">High-Priority Overdue Cases</p>
          </div>
        </div>
      </div>

      <div className="premium-card p-4 shadow-lg border-0">
        <h5 className="fw-bold mb-4">Vaccination Coverage Details</h5>
        <div className="table-responsive">
          <table className="table align-middle">
            <thead className="text-muted small uppercase">
              <tr>
                <th className="border-0">VACCINE</th>
                <th className="border-0">ELIGIBLE</th>
                <th className="border-0">VACCINATED %</th>
                <th className="border-0" style={{ width: '40%' }}>COVERAGE RATE</th>
              </tr>
            </thead>
            <tbody>
              {stats.coverageData.map((data, index) => (
                <tr key={index} className="border-bottom">
                  <td className="py-4 fw-bold" style={{ color: 'var(--primary-plum)' }}>{data.vaccine}</td>
                  <td className="py-4">{data.eligible}</td>
                  <td className="py-4">{data.rate}%</td>
                  <td className="py-4 pe-4">
                    <div className="d-flex align-items-center">
                      <div className="progress flex-grow-1 rounded-pill" style={{ height: '10px', background: 'rgba(0,0,0,0.05)' }}>
                        <div 
                          className="progress-bar rounded-pill" 
                          role="progressbar" 
                          style={{ width: `${data.rate}%`, background: data.color }}
                        ></div>
                      </div>
                      <span className="ms-3 fw-bold small" style={{ color: data.color }}>{data.rate}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;