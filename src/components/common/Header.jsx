import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { FaShieldAlt, FaBell } from 'react-icons/fa'
import { userAPI, notificationAPI, authAPI } from '../../services/api'
import { toast } from 'react-toastify'

const Header = ({ isAdmin = false }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [showDropdown, setShowDropdown] = useState(false)
  const [userName, setUserName] = useState('')
  const [showEditModal, setShowEditModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phoneNumber: ''
  })
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    const name = sessionStorage.getItem('userName') || (isAdmin ? 'Admin' : 'Guest')
    // Filter out standalone "User" word
    const displayName = name === 'User' ? (isAdmin ? 'Admin' : 'Guest') : name
    setUserName(displayName)
    if (isAdmin) {
      loadProfile()
    } else {
      loadUnreadCount()
    }
  }, [])

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile()
      setProfile({
        fullName: response.data.fullName,
        email: response.data.email,
        phoneNumber: response.data.phoneNumber || ''
      })
    } catch (error) {
      console.error('Error loading profile:', error)
    }
  }

  const loadUnreadCount = async () => {
    try {
      const response = await notificationAPI.getAll()
      const data = Array.isArray(response.data) ? response.data : []
      const unread = data.filter(n => !n.isRead).length
      setUnreadCount(unread)
    } catch (error) {
      console.error('Error loading notifications:', error)
    }
  }

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value })
  }

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value })
  }

  const handleSaveProfile = async () => {
    try {
      await userAPI.updateProfile(profile)
      sessionStorage.setItem('userName', profile.fullName)
      setUserName(profile.fullName)
      toast.success('Profile updated successfully!')
      setShowEditModal(false)
    } catch (error) {
      toast.error('Error updating profile: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match!')
      return
    }
    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters!')
      return
    }
    try {
      await userAPI.changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      })
      toast.success('Password changed successfully!')
      setShowPasswordModal(false)
      setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (error) {
      toast.error('Error changing password: ' + (error.response?.data?.error || 'Please try again'))
    }
  }
  
  const navItems = isAdmin 
    ? [
        { label: 'Dashboard', path: '/admin/dashboard' },
        { label: 'Users', path: '/admin/users' },
        { label: 'Schedule', path: '/admin/schedule' },
        { label: 'Doctors', path: '/admin/doctors' }
      ]
    : [
        { label: 'Dashboard', path: '/parent/dashboard' },
        { label: 'My Children', path: '/parent/profile' }
      ]

  return (
    <header className="dashboard-header">
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center">
          <div className="logo" onClick={() => navigate(isAdmin ? '/admin/dashboard' : '/parent/dashboard')} style={{cursor: 'pointer'}}>
            <FaShieldAlt className="logo-icon" style={{color: '#5eb3b3'}} />
            <span className="logo-text" style={{color: '#2d2d2d'}}>TinyGuard</span>
          </div>
          
          <nav className="dashboard-nav d-none d-md-flex">
            {navItems.map((item, index) => (
              <a 
                key={index}
                href={item.path}
                className={location.pathname === item.path ? 'active' : ''}
                onClick={(e) => {
                  if (item.path !== '#') {
                    e.preventDefault()
                    navigate(item.path)
                  }
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="d-flex align-items-center gap-3">
            {!isAdmin && (
              <div className="position-relative" onClick={() => navigate('/parent/notifications')} style={{cursor: 'pointer'}}>
                <FaBell size={20} className="text-muted" />
                {unreadCount > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{fontSize: '0.6rem'}}>
                    {unreadCount}
                  </span>
                )}
              </div>
            )}
            
            <div className="user-profile" onClick={() => setShowDropdown(!showDropdown)}>
              <span className="user-name d-none d-md-inline">{userName}</span>
              <span className="dropdown-arrow">▼</span>
              
              {showDropdown && (
                <div className="user-dropdown">
                  {isAdmin && (
                    <>
                      <button onClick={() => {
                        setShowEditModal(true)
                        setShowDropdown(false)
                      }}>Edit Profile</button>
                      <button onClick={() => {
                        setShowPasswordModal(true)
                        setShowDropdown(false)
                      }}>Change Password</button>
                    </>
                  )}
                  <button onClick={async () => {
                    try {
                      await authAPI.logout()
                    } catch (error) {
                      console.error('Logout error:', error)
                    } finally {
                      sessionStorage.clear()
                      navigate('/')
                    }
                  }}>Log Out</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Profile</h5>
                <button className="btn-close" onClick={() => setShowEditModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    value={profile.fullName}
                    onChange={handleProfileChange}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    name="phoneNumber"
                    value={profile.phoneNumber}
                    onChange={handleProfileChange}
                    className="form-control"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Cancel</button>
                <button className="btn btn-teal" onClick={handleSaveProfile}>Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Change Password</h5>
                <button className="btn-close" onClick={() => setShowPasswordModal(false)}></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">New Password</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className="form-control"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Confirm New Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className="form-control"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowPasswordModal(false)}>Cancel</button>
                <button className="btn btn-teal" onClick={handleChangePassword}>Change Password</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
