import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Public Pages
import Homepage from '../pages/Homepage'
import Login from '../pages/Login'
import Register from '../pages/Register'

// Parent Pages
import ParentDashboard from '../pages/parent/Dashboard'
import VaccinationSchedule from '../pages/parent/VaccinationSchedule'
import ChildProfile from '../pages/parent/ChildProfile'
import Appointments from '../pages/parent/Appointments'
import ParentSettings from '../pages/parent/Settings'
import Notifications from '../pages/parent/Notifications'

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard'
import ManageUsers from '../pages/admin/ManageUsers'
import ManageSchedule from '../pages/admin/ManageSchedule'
import ManageDoctors from '../pages/admin/ManageDoctors'
import ManageAppointments from '../pages/admin/ManageAppointments'
import VaccinationRecords from '../pages/admin/VaccinationRecords'
import SystemSettings from '../pages/admin/SystemSettings'
import Reports from '../pages/admin/Reports'

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Homepage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Parent Routes */}
      <Route path="/parent/dashboard" element={<ParentDashboard />} />
      <Route path="/parent/schedule" element={<VaccinationSchedule />} />
      <Route path="/parent/profile" element={<ChildProfile />} />
      <Route path="/parent/appointments" element={<Appointments />} />
      <Route path="/parent/notifications" element={<Notifications />} />
      <Route path="/parent/settings" element={<ParentSettings />} />
      
      {/* Admin Routes */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/users" element={<ManageUsers />} />
      <Route path="/admin/schedule" element={<ManageSchedule />} />
      <Route path="/admin/doctors" element={<ManageDoctors />} />
      <Route path="/admin/appointments" element={<ManageAppointments />} />
      <Route path="/admin/vaccination-records" element={<VaccinationRecords />} />
      <Route path="/admin/settings" element={<SystemSettings />} />
      <Route path="/admin/reports" element={<Reports />} />
      
      {/* Catch All */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
