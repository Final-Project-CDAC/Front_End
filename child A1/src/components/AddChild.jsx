import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddChild = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [ageMonths, setAgeMonths] = useState("");

  const calculateAgeInMonths = (dobValue) => {
    const birthDate = new Date(dobValue);
    const today = new Date();
    let months = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth());
    return months >= 0 ? months : 0;
  };

  const handleDobChange = (e) => {
    const selectedDob = e.target.value;
    setDob(selectedDob);
    setAgeMonths(calculateAgeInMonths(selectedDob));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userRole = localStorage.getItem("userRole");
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    const childData = { firstName, lastName, dob, ageMonths, gender, parentEmail: currentUser?.email };
    const children = JSON.parse(localStorage.getItem("children")) || [];
    children.push(childData);
    localStorage.setItem("children", JSON.stringify(children));

    alert("Child Added Successfully!");
    navigate(userRole === 'ADMIN' ? '/dashboard' : '/parent-dashboard');
  };

  return (
    <div className="card p-4">
      <h3>👶 Add New Child</h3>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-3"><label>First Name</label><input className="form-control" onChange={(e) => setFirstName(e.target.value)} required /></div>
          <div className="col-md-6 mb-3"><label>Last Name</label><input className="form-control" onChange={(e) => setLastName(e.target.value)} required /></div>
          <div className="col-md-6 mb-3"><label>DOB</label><input type="date" className="form-control" onChange={handleDobChange} required /></div>
          <div className="col-md-6 mb-3"><label>Age (Months)</label><input className="form-control" value={ageMonths} readOnly /></div>
        </div>
        <button type="submit" className="btn btn-primary">Add Child</button>
      </form>
    </div>
  );
};
export default AddChild;