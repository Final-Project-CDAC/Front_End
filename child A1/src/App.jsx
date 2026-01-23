import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Components
import Login from './components/Login';
import Register from './components/Register';
import Layout from './components/Layout';
import AdminDashboard from './components/AdminDashboard';
import ParentDashboard from './components/ParentDashboard';
import ManageUsers from './components/ManageUsers';
import AddUser from './components/AddUser';
import AddChild from './components/AddChild';
import VaccineSchedule from './components/VaccineSchedule';
import Reports from './components/Reports';
import Announcements from './components/Announcements';
import CreateAnnouncement from './components/CreateAnnouncement';
import VaccinationRecords from './components/VaccinationRecords';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes inside Layout */}
        <Route path="/dashboard" element={<Layout><AdminDashboard /></Layout>} />
        <Route path="/parent-dashboard" element={<Layout><ParentDashboard /></Layout>} />
        <Route path="/users" element={<Layout><ManageUsers /></Layout>} />
        <Route path="/add-user" element={<Layout><AddUser /></Layout>} />
        <Route path="/add-child" element={<Layout><AddChild /></Layout>} />
        <Route path="/vaccine-schedule" element={<Layout><VaccineSchedule /></Layout>} />
        <Route path="/reports" element={<Layout><Reports /></Layout>} />
        <Route path="/announcements" element={<Layout><Announcements /></Layout>} />
        <Route path="/create-announcement" element={<Layout><CreateAnnouncement /></Layout>} />
        <Route path="/records" element={<Layout><VaccinationRecords /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;