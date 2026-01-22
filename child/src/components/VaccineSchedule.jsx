import React from 'react';

const VaccineSchedule = () => {
  return (
    <div>
        <h2 className="mb-4">Recommended Vaccine Schedule</h2>
        <div className="card">
            <div className="card-body">
                <div className="timeline">
                    {[
                        {age: "At Birth", vaccines: ["BCG (TB Protection)", "Hep-B Birth Dose", "OPV-0"]},
                        {age: "6 Weeks", vaccines: ["Pentavalent-1", "OPV-1", "Rotavirus-1"]},
                        {age: "10 Weeks", vaccines: ["Pentavalent-2", "OPV-2", "Rotavirus-2"]},
                        {age: "14 Weeks", vaccines: ["Pentavalent-3", "OPV-3", "IPV", "Rotavirus-3"]},
                        {age: "9 Months", vaccines: ["Measles & Rubella (MR-1)", "Vitamin A"]},
                    ].map((item, index) => (
                        <div className="timeline-item" key={index}>
                            <span className="badge rounded-pill bg-primary mb-2" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>{item.age}</span>
                            <div className="card bg-light">
                                <div className="card-body">
                                    {item.vaccines.map((v, i) => (
                                        <div key={i}>
                                            <h6 className="mb-1">{v}</h6>
                                            {i < item.vaccines.length - 1 && <hr className="my-2"/>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};
export default VaccineSchedule;