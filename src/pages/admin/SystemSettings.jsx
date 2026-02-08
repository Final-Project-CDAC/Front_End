import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { adminAPI } from '../../services/api'
import { toast } from 'react-toastify'

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    platformName: 'TinyGuard',
    supportEmail: 'support@tinyguard.com',
    timeZone: 'UTC-8:00',
    maintenanceMode: false,
    emailNotifications: true,
    smsNotifications: true
  })
  const [loading, setLoading] = useState(true)
  const [backupLoading, setBackupLoading] = useState(false)
  const [notificationLoading, setNotificationLoading] = useState(false)
  const [lastBackup, setLastBackup] = useState(null)

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await adminAPI.getSettings()
      setSettings(response.data)
      setLastBackup(response.data.lastBackupDate)
    } catch (error) {
      console.error('Error loading settings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBackup = async () => {
    setBackupLoading(true)
    try {
      await adminAPI.backupDatabase()
      const now = new Date().toLocaleString()
      setLastBackup(now)
      toast.success('Database backup completed successfully!')
    } catch (error) {
      toast.error('Backup failed: ' + (error.response?.data?.error || 'Please try again'))
    } finally {
      setBackupLoading(false)
    }
  }

  const handleGenerateNotifications = async () => {
    setNotificationLoading(true)
    try {
      await adminAPI.generateNotifications()
      toast.success('Vaccination reminders generated successfully!')
    } catch (error) {
      toast.error('Error generating notifications: ' + (error.response?.data?.error || 'Please try again'))
    } finally {
      setNotificationLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setSettings({
      ...settings,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleSave = async () => {
    try {
      await adminAPI.updateSettings(settings)
      toast.success('Settings saved successfully!')
    } catch (error) {
      toast.error('Error saving settings: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <Header isAdmin={true} />
      <div className="d-flex">
        <Sidebar isAdmin={true} />
        <main className="dashboard-content">
          <h1 className="page-title">System Configuration & Settings</h1>

          <div className="row g-4">
            {/* General Settings */}
            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">General Settings</h5>
                
                <div className="row mb-3">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Platform Name</label>
                    <input 
                      type="text" 
                      name="platformName" 
                      value={settings.platformName} 
                      onChange={handleChange} 
                      className="form-control" 
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Support Email</label>
                    <input 
                      type="email" 
                      name="supportEmail" 
                      value={settings.supportEmail} 
                      onChange={handleChange} 
                      className="form-control" 
                    />
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Time Zone</label>
                    <select 
                      name="timeZone" 
                      value={settings.timeZone} 
                      onChange={handleChange} 
                      className="form-select"
                    >
                      <option value="UTC-8:00">UTC-8:00 Pacific Time</option>
                      <option value="UTC-7:00">UTC-7:00 Mountain Time</option>
                      <option value="UTC-6:00">UTC-6:00 Central Time</option>
                      <option value="UTC-5:00">UTC-5:00 Eastern Time</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-bold">Maintenance Mode</label>
                    <div className="d-flex align-items-center mt-2">
                      <label className="toggle-switch me-3">
                        <input 
                          type="checkbox" 
                          name="maintenanceMode" 
                          checked={settings.maintenanceMode} 
                          onChange={handleChange} 
                        />
                        <span className="slider"></span>
                      </label>
                      <span className="text-muted">{settings.maintenanceMode ? 'On' : 'Off'}</span>
                    </div>
                  </div>
                </div>

                <button className="btn btn-teal" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">Notification Settings</h5>
                
                <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                  <span className="fw-bold">Enable Email Notifications</span>
                  <div className="d-flex align-items-center gap-2">
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        name="emailNotifications" 
                        checked={settings.emailNotifications} 
                        onChange={handleChange} 
                      />
                      <span className="slider"></span>
                    </label>
                    <button className="btn btn-sm btn-teal">Configure SMTP</button>
                  </div>
                </div>

                <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom">
                  <span className="fw-bold">Enable SMS Notifications</span>
                  <div className="d-flex align-items-center gap-2">
                    <label className="toggle-switch">
                      <input 
                        type="checkbox" 
                        name="smsNotifications" 
                        checked={settings.smsNotifications} 
                        onChange={handleChange} 
                      />
                      <span className="slider"></span>
                    </label>
                    <button className="btn btn-sm btn-teal">Configure Gateway</button>
                  </div>
                </div>

                <div>
                  <label className="form-label fw-bold">Default Reminder Timing</label>
                  <select className="form-select mb-4">
                    <option>1 week & 1 day before</option>
                    <option>2 weeks before</option>
                    <option>1 week before</option>
                    <option>3 days before</option>
                  </select>
                </div>

                <button className="btn btn-teal" onClick={handleSave}>
                  Save Changes
                </button>
              </div>
            </div>

            {/* Data & Backup */}
            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-4">Data & Backup</h5>
                
                <div className="d-flex justify-content-between align-items-center p-3 mb-3" style={{background: '#f0f0f0', borderRadius: '8px'}}>
                  <div>
                    <div className="fw-bold mb-1">Last Backup</div>
                    <div className="text-muted">{lastBackup || 'No backup yet'}</div>
                  </div>
                  <button 
                    className="btn btn-teal" 
                    onClick={handleBackup}
                    disabled={backupLoading}
                  >
                    {backupLoading ? 'Backing up...' : 'Backup Now'}
                  </button>
                </div>

                <div className="d-flex justify-content-between align-items-center p-3" style={{background: '#fff9e6', borderRadius: '8px'}}>
                  <div>
                    <div className="fw-bold mb-1">Generate Vaccination Reminders</div>
                    <div className="text-muted">Manually trigger notification generation</div>
                  </div>
                  <button 
                    className="btn btn-yellow" 
                    onClick={handleGenerateNotifications}
                    disabled={notificationLoading}
                  >
                    {notificationLoading ? 'Generating...' : 'Generate Now'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default SystemSettings
