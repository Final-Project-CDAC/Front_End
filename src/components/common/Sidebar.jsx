import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { FaHome, FaCalendarCheck, FaUser, FaCalendarAlt, FaCog, FaUsers, FaUserMd, FaFileAlt, FaCalendar, FaBell, FaSyringe } from 'react-icons/fa'

const Sidebar = ({ isAdmin = false }) => {
  const navigate = useNavigate()
  const location = useLocation()

  const parentMenuItems = [
    { icon: <FaHome />, label: 'Overview', path: '/parent/dashboard' },
    { icon: <FaCalendarCheck />, label: 'Vaccination Schedule', path: '/parent/schedule' },
    { icon: <FaUser />, label: 'Child Profile', path: '/parent/profile' },
    { icon: <FaCalendarAlt />, label: 'Appointments', path: '/parent/appointments' },
    { icon: <FaBell />, label: 'Notifications', path: '/parent/notifications' },
    { icon: <FaCog />, label: 'Settings', path: '/parent/settings' }
  ]

  const adminMenuItems = [
    { icon: <FaHome />, label: 'Overview', path: '/admin/dashboard' },
    { icon: <FaUsers />, label: 'Manage Users', path: '/admin/users' },
    { icon: <FaCalendar />, label: 'Manage Schedule', path: '/admin/schedule' },
    { icon: <FaCalendarAlt />, label: 'Manage Appointments', path: '/admin/appointments' },
    { icon: <FaSyringe />, label: 'Vaccination Records', path: '/admin/vaccination-records' },
    { icon: <FaUserMd />, label: 'Manage Doctors', path: '/admin/doctors' },
    { icon: <FaCog />, label: 'System Settings', path: '/admin/settings' },
    { icon: <FaFileAlt />, label: 'Reports', path: '/admin/reports' }
  ]

  const menuItems = isAdmin ? adminMenuItems : parentMenuItems

  return (
    <aside className="sidebar">
      {menuItems.map((item, index) => (
        <div
          key={index}
          className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          onClick={() => navigate(item.path)}
        >
          <span className="sidebar-icon">{item.icon}</span>
          <span className="sidebar-label">{item.label}</span>
        </div>
      ))}
    </aside>
  )
}

export default Sidebar
