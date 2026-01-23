import React, { useState } from 'react';

const VaccineSchedule = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle Dark Mode Logic to match the Dashboard
  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.setAttribute('data-theme', darkMode ? 'light' : 'dark');
  };

  const scheduleData = [
    { age: "At Birth", vaccines: "BCG, OPV (0), Hep B-1", importance: "BCG prevents tuberculosis; OPV protects against polio; Hep B fights liver infections." },
    { age: "6 Weeks", vaccines: "DPT-1, IPV-1, Hep B-2, Hib-1, Rotavirus-1, PCV-1", importance: "Protects against diphtheria, pertussis, tetanus, polio, hepatitis B, pneumonia, and diarrheal diseases." },
    { age: "10 Weeks", vaccines: "DPT-2, IPV-2, Hib-2, Rotavirus-2, PCV-2", importance: "Reinforces immunity against previously administered diseases." },
    { age: "14 Weeks", vaccines: "DPT-3, IPV-3, Hib-3, Rotavirus-3, PCV-3", importance: "Third doses provide sustained protection." },
    { age: "6 Months", vaccines: "Hepatitis B-3", importance: "Final dose of Hep B to ensure full immunity." },
    { age: "9 Months", vaccines: "Measles-Rubella-1, JE-1 (in endemic areas)", importance: "Measles can be fatal in infants; rubella causes birth defects." },
    { age: "12 Months", vaccines: "Hep A-1 (optional)", importance: "Prevents hepatitis A, especially in high-risk areas." },
    { age: "15 Months", vaccines: "M.M.R-2, Varicella-1, PCV Booster", importance: "Combats measles, mumps, rubella, chickenpox, and respiratory infections." }
  ];

  return (
    <div className="container-fluid py-4">
      {/* Header Section */}
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h2 className="fw-bold mb-0" style={{ color: 'var(--primary-plum)' }}>Vaccination Chart for Children</h2>
          <p className="text-muted small">India Universal Immunization Programme (2025)</p>
        </div>
        <button onClick={toggleTheme} className="btn btn-outline-secondary rounded-pill px-4 shadow-sm">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      {/* Premium Schedule Table */}
      <div className="premium-card p-0 overflow-hidden shadow-lg border-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead style={{ background: 'var(--primary-plum)', color: '#fff' }}>
              <tr>
                <th className="py-4 ps-4 border-0" style={{ width: '15%' }}>AGE</th>
                <th className="py-4 border-0" style={{ width: '35%' }}>VACCINES GIVEN</th>
                <th className="py-4 border-0 pe-4" style={{ width: '50%' }}>IMPORTANCE</th>
              </tr>
            </thead>
            <tbody>
              {scheduleData.map((item, index) => (
                <tr key={index} className="border-bottom">
                  <td className="ps-4 fw-bold py-4" style={{ color: 'var(--primary-plum)' }}>{item.age}</td>
                  <td className="fw-bold text-dark py-4">
                    <div className="d-flex flex-wrap gap-2">
                      {item.vaccines.split(', ').map((v, i) => (
                        <span key={i} className="badge rounded-pill bg-soft-primary px-3 py-2" 
                              style={{ backgroundColor: 'rgba(142, 33, 87, 0.08)', color: '#8e2157', border: '1px solid rgba(142, 33, 87, 0.1)' }}>
                          {v}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="text-muted small py-4 pe-4 italic" style={{ lineHeight: '1.6' }}>
                    {item.importance}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Footer */}
      <div className="mt-5 p-4 rounded-4" style={{ background: 'rgba(142, 33, 87, 0.03)', borderLeft: '5px solid var(--primary-plum)' }}>
        <p className="mb-0 small text-muted">
          <strong>Did you know?</strong> As per NFHS-5 (2020-21), only 76.4% of Indian children aged 12-23 months received all basic vaccinations. Following the schedule ensures your child's safety.
        </p>
      </div>
    </div>
  );
};

export default VaccineSchedule;