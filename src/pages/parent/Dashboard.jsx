import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaClock, FaPlus } from 'react-icons/fa'
import { childAPI, vaccinationAPI } from '../../services/api'
import { toast } from 'react-toastify'

const Dashboard = () => {
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [vaccinations, setVaccinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddChild, setShowAddChild] = useState(false)
  const [childForm, setChildForm] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: 'male',
    bloodType: '',
    allergies: ''
  })
  const userName = sessionStorage.getItem('userName') || 'User'

  useEffect(() => {
    loadChildren()
  }, [])

  useEffect(() => {
    if (selectedChild) {
      loadVaccinations(selectedChild.id)
    }
  }, [selectedChild])

  const loadChildren = async () => {
    try {
      const response = await childAPI.getAll()
      setChildren(response.data)
      if (response.data.length > 0) {
        setSelectedChild(response.data[0])
      }
    } catch (error) {
      console.error('Error loading children:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadVaccinations = async (childId) => {
    try {
      const response = await vaccinationAPI.getByChild(childId)
      setVaccinations(response.data)
    } catch (error) {
      console.error('Error loading vaccinations:', error)
    }
  }

  const handleAddChild = async (e) => {
    e.preventDefault()
    try {
      await childAPI.create(childForm)
      setShowAddChild(false)
      setChildForm({ fullName: '', dateOfBirth: '', gender: 'male', bloodType: '', allergies: '' })
      loadChildren()
    } catch (error) {
      toast.error('Error adding child: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  const calculateAge = (dob) => {
    const birthDate = new Date(dob)
    const today = new Date()
    const months = (today.getFullYear() - birthDate.getFullYear()) * 12 + (today.getMonth() - birthDate.getMonth())
    return months
  }

  const getUpcomingVaccinations = () => {
    return vaccinations.filter(v => v.status === 'UPCOMING' || v.status === 'DUE_SOON' || v.status === 'OVERDUE')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
  }

  const getCompletionPercentage = () => {
    if (vaccinations.length === 0) return 0
    const completed = vaccinations.filter(v => v.status === 'COMPLETED').length
    return Math.round((completed / vaccinations.length) * 100)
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
          <h1 className="page-title">Welcome, {userName}! {selectedChild ? `Here's an overview for ${selectedChild.fullName}.` : 'Add a child to get started.'}</h1>

          {children.length === 0 ? (
            <div className="card-custom text-center py-5">
              <h4 className="mb-3">No Children Added Yet</h4>
              <p className="text-muted mb-4">Add your first child to start tracking vaccinations</p>
              <button className="btn btn-yellow" onClick={() => setShowAddChild(true)}>
                <FaPlus className="me-2" /> Add Child
              </button>
            </div>
          ) : (
            <>
              <div className="row mb-4">
                <div className="col-lg-4">
                  <div className="card-custom">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold mb-0">Child Selector</h5>
                      <button className="btn btn-sm btn-teal" onClick={() => setShowAddChild(true)}>
                        <FaPlus />
                      </button>
                    </div>
                    <select 
                      className="form-select" 
                      value={selectedChild?.id || ''}
                      onChange={(e) => {
                        const child = children.find(c => c.id === parseInt(e.target.value))
                        setSelectedChild(child)
                      }}
                    >
                      {children.map(child => (
                        <option key={child.id} value={child.id}>
                          {child.fullName} ({calculateAge(child.dateOfBirth)} months)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="col-lg-8">
                  <div className="card-custom">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="fw-bold mb-0">Overall Progress</h5>
                      <span className="h4 mb-0" style={{color: 'var(--primary-teal)'}}>{getCompletionPercentage()}% Completed</span>
                    </div>
                    <div className="progress" style={{height: '12px'}}>
                      <div className="progress-bar progress-bar-custom" role="progressbar" style={{width: `${getCompletionPercentage()}%`}}></div>
                    </div>
                    <p className="text-muted mt-2 mb-0">
                      {getCompletionPercentage() === 100 ? `${selectedChild?.fullName} is fully up-to-date!` : `${selectedChild?.fullName} has ${vaccinations.filter(v => v.status === 'COMPLETED').length} of ${vaccinations.length} vaccines completed.`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-lg-8">
                  <div className="card-custom">
                    <h4 className="fw-bold mb-3">Upcoming Vaccinations</h4>
                    {getUpcomingVaccinations().length === 0 ? (
                      <p className="text-muted">No upcoming vaccinations</p>
                    ) : (
                      getUpcomingVaccinations().slice(0, 3).map((vac, index) => (
                        <div key={index} className={`vaccine-card ${vac.status.toLowerCase().replace('_', '-')} d-flex align-items-center gap-3 mb-3`}>
                          <div className={`vaccine-icon ${vac.status.toLowerCase().replace('_', '-')}-icon`}>
                            <FaClock />
                          </div>
                          <div className="flex-grow-1">
                            <h5 className="fw-bold mb-1">{vac.vaccineName} - {vac.ageMilestone}</h5>
                            <p className="mb-0"><strong>Due:</strong> {new Date(vac.dueDate).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="card-custom">
                    <h4 className="fw-bold mb-3">Recent Activity</h4>
                    {vaccinations.filter(v => v.status === 'COMPLETED').slice(-2).reverse().map((vac, index) => (
                      <div key={index} className={index === 0 ? 'border-bottom pb-3 mb-3' : ''}>
                        <p className="mb-0 text-muted">Marked "{vac.vaccineName}" as given on {new Date(vac.givenDate).toLocaleDateString()}</p>
                      </div>
                    ))}
                    {vaccinations.filter(v => v.status === 'COMPLETED').length === 0 && (
                      <p className="text-muted">No activity yet</p>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {showAddChild && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Add New Child</h5>
                    <button type="button" className="btn-close" onClick={() => setShowAddChild(false)}></button>
                  </div>
                  <form onSubmit={handleAddChild}>
                    <div className="modal-body">
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={childForm.fullName}
                          onChange={(e) => setChildForm({...childForm, fullName: e.target.value})}
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Date of Birth</label>
                        <input 
                          type="date" 
                          className="form-control" 
                          value={childForm.dateOfBirth}
                          onChange={(e) => setChildForm({...childForm, dateOfBirth: e.target.value})}
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Gender</label>
                        <select 
                          className="form-select" 
                          value={childForm.gender}
                          onChange={(e) => setChildForm({...childForm, gender: e.target.value})}
                        >
                          <option value="male">Male</option>
                          <option value="female">Female</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Blood Type (Optional)</label>
                        <select 
                          className="form-select" 
                          value={childForm.bloodType}
                          onChange={(e) => setChildForm({...childForm, bloodType: e.target.value})}
                        >
                          <option value="">Select Blood Type</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Allergies (Optional)</label>
                        <textarea 
                          className="form-control" 
                          rows="2"
                          placeholder="e.g., Peanuts, Penicillin, None"
                          value={childForm.allergies}
                          onChange={(e) => setChildForm({...childForm, allergies: e.target.value})}
                        ></textarea>
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowAddChild(false)}>Cancel</button>
                      <button type="submit" className="btn btn-teal">Add Child</button>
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

export default Dashboard
