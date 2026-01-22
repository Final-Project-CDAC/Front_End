import React from 'react';

const Reports = () => {
  return (
    <div>
        <h2 className="mb-4">📈 Vaccination Reports & Analytics</h2>
        <div className="row mb-4">
            <div className="col-md-3"><div className="card p-3 text-center"><h3>94.2%</h3><p className="text-muted">Completion Rate</p></div></div>
            <div className="col-md-3"><div className="card p-3 text-center"><h3>1,248</h3><p className="text-muted">Total Vaccinations</p></div></div>
            <div className="col-md-3"><div className="card p-3 text-center"><h3>34</h3><p className="text-muted">Overdue Cases</p></div></div>
        </div>

        <div className="card mt-4">
            <div className="card-header bg-white"><h5>Vaccination Coverage</h5></div>
            <div className="card-body">
                <table className="table">
                    <thead><tr><th>Vaccine</th><th>Eligible</th><th>Vaccinated</th><th>Coverage</th></tr></thead>
                    <tbody>
                        <tr><td>BCG</td><td>432</td><td>425</td><td><div className="progress"><div className="progress-bar bg-success" style={{width: '98%'}}>98%</div></div></td></tr>
                        <tr><td>Pentavalent-1</td><td>410</td><td>395</td><td><div className="progress"><div className="progress-bar bg-success" style={{width: '96%'}}>96%</div></div></td></tr>
                        <tr><td>MMR-1</td><td>380</td><td>352</td><td><div className="progress"><div className="progress-bar bg-warning" style={{width: '92%'}}>92%</div></div></td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );
};
export default Reports;