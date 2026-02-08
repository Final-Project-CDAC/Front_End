import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { userAPI } from '../../services/api'
import { toast } from 'react-toastify'

const Settings = () => {
  const [user, setUser] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showPasswordModal, setShowPasswordModal] = useState(false)
  const [editForm, setEditForm] = useState({ fullName: '', email: '' })
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      const response = await userAPI.getProfile()
      setUser(response.data)
      setEditForm({ fullName: response.data.fullName, email: response.data.email })
    } catch (error) {
      console.error('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEditSubmit = async (e) => {
    e.preventDefault()
    try {
      await userAPI.updateProfile(editForm)
      sessionStorage.setItem('userName', editForm.fullName)
      sessionStorage.setItem('userEmail', editForm.email)
      setShowEditModal(false)
      loadProfile()
      toast.success('Profile updated successfully!')
    } catch (error) {
      toast.error('Error updating profile: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  const handlePasswordSubmit = async (e) => {
    e.preventDefault()
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match')
      return
    }
    if (passwordForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    try {
      await userAPI.changePassword({ currentPassword: passwordForm.currentPassword, newPassword: passwordForm.newPassword })
      setShowPasswordModal(false)
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
      toast.success('Password changed successfully!')
    } catch (error) {
      toast.error('Error changing password: ' + (error.response?.data?.message || 'Current password is incorrect'))
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <Header />
      <div className="d-flex">
        <Sidebar />
        <main className="dashboard-content">
          <h1 className="page-title">Settings</h1>

          <div className="row g-4">
            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">Account Settings</h5>
                <div className="mb-3">
                  <strong className="text-muted d-block mb-1">Full Name</strong>
                  <span>{user?.fullName}</span>
                </div>
                <div className="mb-3">
                  <strong className="text-muted d-block mb-1">Email Address</strong>
                  <span>{user?.email}</span>
                </div>
                <div className="mb-4">
                  <button className="btn btn-teal me-2" onClick={() => setShowEditModal(true)}>Edit Profile</button>
                  <button className="btn btn-outline-secondary" onClick={() => setShowPasswordModal(true)}>Change Password</button>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">Notification Preferences</h5>
                <p className="text-muted">Notification settings coming soon</p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">Privacy & Data</h5>
                <p className="text-muted">Privacy settings coming soon</p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">App Settings</h5>
                <p className="text-muted">App settings coming soon</p>
              </div>
            </div>
          </div>

          {showEditModal && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Edit Profile</h5>
                    <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
                  </div>
                  <form onSubmit={handleEditSubmit}>
                    <div className="modal-body">
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-control" value={editForm.fullName} onChange={(e) => setEditForm({...editForm, fullName: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input type="email" className="form-control" value={editForm.email} onChange={(e) => setEditForm({...editForm, email: e.target.value})} required />
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Cancel</button>
                      <button type="submit" className="btn btn-teal">Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {showPasswordModal && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Change Password</h5>
                    <button type="button" className="btn-close" onClick={() => setShowPasswordModal(false)}></button>
                  </div>
                  <form onSubmit={handlePasswordSubmit}>
                    <div className="modal-body">
                      <div className="mb-3">
                        <label className="form-label">Current Password</label>
                        <input type="password" className="form-control" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({...passwordForm, currentPassword: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">New Password</label>
                        <input type="password" className="form-control" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Confirm New Password</label>
                        <input type="password" className="form-control" value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})} required />
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowPasswordModal(false)}>Cancel</button>
                      <button type="submit" className="btn btn-teal">Change Password</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default Settings
