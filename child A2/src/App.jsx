import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify'; // Import ToastContainer
import 'react-toastify/dist/ReactToastify.css'; // Import CSS

// Import Components
import Layout from './components/Layout';
import Login from './components/Login';
import Register from './components/Register';
import AdminDashboard from './components/AdminDashboard';
import ParentDashboard from './components/ParentDashboard';
import AddChild from './components/AddChild';
import AddUser from './components/AddUser'; // Or RegisterFaculty if renamed
import ManageUsers from './components/ManageUsers';
import EditUser from './components/EditUser'; // The file we created earlier
import Profile from './components/Profile'; // The file we created earlier
import Announcements from './components/Announcements';
import CreateAnnouncement from './components/CreateAnnouncement';
import VaccinationRecords from './components/VaccinationRecords';
import Reports from './components/Reports';
import VaccineSchedule from './components/VaccineSchedule';

function App() {
  return (
    <Router>
      {/* ToastContainer must be here to work globally */}
      <ToastContainer position="top-right" autoClose={3000} />
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Wrap protected routes in Layout */}
        <Route path="/dashboard" element={<Layout><AdminDashboard /></Layout>} />
        <Route path="/parent-dashboard" element={<Layout><ParentDashboard /></Layout>} />
        <Route path="/users" element={<Layout><ManageUsers /></Layout>} />
        <Route path="/edit-user/:email" element={<Layout><EditUser /></Layout>} />
        <Route path="/profile" element={<Layout><Profile /></Layout>} />
        <Route path="/add-user" element={<Layout><AddUser /></Layout>} />
        <Route path="/add-child" element={<Layout><AddChild /></Layout>} />
        <Route path="/records" element={<Layout><VaccinationRecords /></Layout>} />
        <Route path="/announcements" element={<Layout><Announcements /></Layout>} />
        <Route path="/create-announcement" element={<Layout><CreateAnnouncement /></Layout>} />
        <Route path="/reports" element={<Layout><Reports /></Layout>} />
        <Route path="/vaccine-schedule" element={<Layout><VaccineSchedule /></Layout>} />
        
        <Route path="/" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;