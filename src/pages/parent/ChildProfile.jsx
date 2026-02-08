import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { childAPI, growthAPI } from '../../services/api'
import { FaPlus, FaTrash } from 'react-icons/fa'
import { toast } from 'react-toastify'

const ChildProfile = () => {
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [showAddChild, setShowAddChild] = useState(false)
  const [showBasicInfoModal, setShowBasicInfoModal] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)
  const [showGrowthModal, setShowGrowthModal] = useState(false)
  const [childForm, setChildForm] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: 'male',
    bloodType: '',
    allergies: ''
  })
  const [basicInfo, setBasicInfo] = useState({})
  const [contactInfo, setContactInfo] = useState({})
  const [growthRecords, setGrowthRecords] = useState([])
  const [growthForm, setGrowthForm] = useState({
    recordDate: new Date().toISOString().split('T')[0],
    weight: '',
    height: ''
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadChildren()
  }, [])

  useEffect(() => {
    if (selectedChild) {
      setBasicInfo({
        fullName: selectedChild.fullName || '',
        dateOfBirth: selectedChild.dateOfBirth || '',
        gender: selectedChild.gender || 'MALE',
        bloodType: selectedChild.bloodType || '',
        allergies: selectedChild.allergies || ''
      })
      const userName = sessionStorage.getItem('userName') || ''
      setContactInfo({
        primaryName: selectedChild.primaryContactName || userName,
        primaryRelation: selectedChild.primaryContactRelation || '',
        primaryPhone: selectedChild.primaryContactPhone || '',
        primaryEmail: selectedChild.primaryContactEmail || '',
        secondaryName: selectedChild.secondaryContactName || '',
        secondaryRelation: selectedChild.secondaryContactRelation || '',
        secondaryPhone: selectedChild.secondaryContactPhone || ''
      })
      loadGrowthRecords(selectedChild.id)
    }
  }, [selectedChild])

  const loadChildren = async () => {
    try {
      const response = await childAPI.getAll()
      setChildren(response.data)
      if (response.data.length > 0) {
        // If we have a selected child, find and update it
        if (selectedChild) {
          const updatedChild = response.data.find(c => c.id === selectedChild.id)
          if (updatedChild) {
            setSelectedChild(updatedChild)
          } else {
            setSelectedChild(response.data[0])
          }
        } else {
          setSelectedChild(response.data[0])
        }
      }
    } catch (error) {
      console.error('Error loading children:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadGrowthRecords = async (childId) => {
    try {
      const response = await growthAPI.getByChild(childId)
      setGrowthRecords(response.data)
    } catch (error) {
      console.error('Error loading growth records:', error)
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

  const handleBasicInfoSubmit = async (e) => {
    e.preventDefault()
    try {
      const updatedChild = {
        ...selectedChild,
        fullName: basicInfo.fullName,
        dateOfBirth: basicInfo.dateOfBirth,
        gender: basicInfo.gender.toLowerCase(),
        bloodType: basicInfo.bloodType,
        allergies: basicInfo.allergies
      }
      await childAPI.update(selectedChild.id, updatedChild)
      setShowBasicInfoModal(false)
      await loadChildren()
      toast.success('Basic information updated successfully!')
    } catch (error) {
      toast.error('Error updating child: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    try {
      const updatedChild = {
        ...selectedChild,
        gender: selectedChild.gender.toLowerCase(),
        primaryContactName: contactInfo.primaryName,
        primaryContactRelation: contactInfo.primaryRelation,
        primaryContactPhone: contactInfo.primaryPhone,
        primaryContactEmail: contactInfo.primaryEmail,
        secondaryContactName: contactInfo.secondaryName,
        secondaryContactRelation: contactInfo.secondaryRelation,
        secondaryContactPhone: contactInfo.secondaryPhone
      }
      await childAPI.update(selectedChild.id, updatedChild)
      setShowContactModal(false)
      await loadChildren()
      toast.success('Contact information updated successfully!')
    } catch (error) {
      toast.error('Error updating contact: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  const handleGrowthSubmit = async (e) => {
    e.preventDefault()
    try {
      await growthAPI.create({
        childId: selectedChild.id,
        recordDate: growthForm.recordDate,
        weight: parseFloat(growthForm.weight),
        height: growthForm.height ? parseFloat(growthForm.height) : null
      })
      setShowGrowthModal(false)
      setGrowthForm({ recordDate: new Date().toISOString().split('T')[0], weight: '', height: '' })
      loadGrowthRecords(selectedChild.id)
    } catch (error) {
      toast.error('Error adding measurement')
    }
  }

  const handleDeleteGrowth = async (id) => {
    if (window.confirm('Delete this measurement?')) {
      try {
        await growthAPI.delete(id)
        loadGrowthRecords(selectedChild.id)
      } catch (error) {
        toast.error('Error deleting measurement')
      }
    }
  }

  const getGrowthChartData = () => {
    return growthRecords.map(record => ({
      age: record.ageInMonths,
      weight: record.weight,
      height: record.height
    }))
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
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="page-title mb-0">Child Profile{selectedChild ? `: ${selectedChild.fullName}` : ''}</h1>
            {children.length > 0 && (
              <button className="btn btn-teal" onClick={() => setShowAddChild(true)}>
                <FaPlus className="me-2" /> Add Another Child
              </button>
            )}
          </div>

          {children.length === 0 ? (
            <div className="card-custom text-center py-5">
              <div className="mb-4">
                <div className="image-circle" style={{width: '200px', height: '200px', margin: '0 auto'}}>
                  <div className="placeholder-image" style={{fontSize: '5rem'}}>👶</div>
                </div>
              </div>
              <h3 className="mb-3">No Children Added Yet</h3>
              <p className="text-muted mb-4">Add your first child to view and manage their profile</p>
              <button className="btn btn-yellow btn-lg" onClick={() => setShowAddChild(true)}>
                <FaPlus className="me-2" /> Add Your First Child
              </button>
            </div>
          ) : (
            <>
              {children.length > 1 && (
                <div className="card-custom mb-4">
                  <label className="form-label fw-bold">Select Child</label>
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
                        {child.fullName}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="row mb-4">
                <div className="col-lg-12">
                  <div className="row g-3">
                    <div className="col-lg-6">
                      <div className="card-custom">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="fw-bold mb-0">Basic Information</h5>
                          <button className="btn btn-sm btn-teal" onClick={() => setShowBasicInfoModal(true)}>Edit</button>
                        </div>
                        <div className="mb-2">
                          <strong className="text-muted">Full Name:</strong> {selectedChild.fullName}
                        </div>
                        <div className="mb-2">
                          <strong className="text-muted">Date of Birth:</strong> {new Date(selectedChild.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="mb-2">
                          <strong className="text-muted">Gender:</strong> {selectedChild.gender}
                        </div>
                        <div className="mb-2">
                          <strong className="text-muted">Blood Type:</strong> {selectedChild.bloodType || 'Not set'}
                        </div>
                        <div>
                          <strong className="text-muted">Allergies:</strong> {selectedChild.allergies || 'None'}
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="card-custom">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="fw-bold mb-0">Parent & Guardian Contact</h5>
                          <button className="btn btn-sm btn-teal" onClick={() => setShowContactModal(true)}>Edit</button>
                        </div>
                        <div className="mb-2">
                          <strong className="text-muted">Primary Contact:</strong> {selectedChild.primaryContactName || 'Not set'} {selectedChild.primaryContactRelation && `(${selectedChild.primaryContactRelation})`}
                        </div>
                        <div className="mb-2">
                          <strong className="text-muted">Phone:</strong> {selectedChild.primaryContactPhone || 'Not set'}
                        </div>
                        <div className="mb-3">
                          <strong className="text-muted">Email:</strong> {selectedChild.primaryContactEmail || 'Not set'}
                        </div>
                        <h6 className="fw-bold mb-2">Secondary Contact</h6>
                        <div className="mb-2">
                          <strong className="text-muted">Name:</strong> {selectedChild.secondaryContactName || 'Not set'} {selectedChild.secondaryContactRelation && `(${selectedChild.secondaryContactRelation})`}
                        </div>
                        <div>
                          <strong className="text-muted">Phone:</strong> {selectedChild.secondaryContactPhone || 'Not set'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-custom">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0">Growth Tracker</h5>
                  <button className="btn btn-teal" onClick={() => setShowGrowthModal(true)}>Add Measurement</button>
                </div>
                
                {growthRecords.length === 0 ? (
                  <div className="text-center py-4">
                    <p className="text-muted">No growth records yet. Add your first measurement!</p>
                  </div>
                ) : (
                  <>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={getGrowthChartData()}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="age" label={{ value: 'Age (months)', position: 'insideBottom', offset: -5 }} />
                        <YAxis yAxisId="left" label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft' }} />
                        <YAxis yAxisId="right" orientation="right" label={{ value: 'Height (cm)', angle: 90, position: 'insideRight' }} />
                        <Tooltip />
                        <Legend />
                        <Line yAxisId="left" type="monotone" dataKey="weight" stroke="#5eb3b3" strokeWidth={2} name="Weight (kg)" />
                        <Line yAxisId="right" type="monotone" dataKey="height" stroke="#ffd966" strokeWidth={2} name="Height (cm)" />
                      </LineChart>
                    </ResponsiveContainer>
                    
                    <div className="mt-4">
                      <h6 className="fw-bold mb-3">Measurement History</h6>
                      <div className="table-responsive">
                        <table className="table table-sm">
                          <thead>
                            <tr>
                              <th>Date</th>
                              <th>Age</th>
                              <th>Weight</th>
                              <th>Height</th>
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {growthRecords.map(record => (
                              <tr key={record.id}>
                                <td>{new Date(record.recordDate).toLocaleDateString()}</td>
                                <td>{record.ageInMonths} months</td>
                                <td>{record.weight} kg</td>
                                <td>{record.height ? `${record.height} cm` : '-'}</td>
                                <td>
                                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteGrowth(record.id)}>
                                    <FaTrash />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                )}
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

          {showBasicInfoModal && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Edit Basic Information</h5>
                    <button type="button" className="btn-close" onClick={() => setShowBasicInfoModal(false)}></button>
                  </div>
                  <form onSubmit={handleBasicInfoSubmit}>
                    <div className="modal-body">
                      <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input type="text" className="form-control" value={basicInfo.fullName} onChange={(e) => setBasicInfo({...basicInfo, fullName: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Date of Birth</label>
                        <input type="date" className="form-control" value={basicInfo.dateOfBirth} onChange={(e) => setBasicInfo({...basicInfo, dateOfBirth: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Gender</label>
                        <select className="form-select" value={basicInfo.gender} onChange={(e) => setBasicInfo({...basicInfo, gender: e.target.value})} required>
                          <option value="MALE">Male</option>
                          <option value="FEMALE">Female</option>
                          <option value="OTHER">Other</option>
                        </select>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Blood Type</label>
                        <input type="text" className="form-control" value={basicInfo.bloodType} onChange={(e) => setBasicInfo({...basicInfo, bloodType: e.target.value})} />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Allergies</label>
                        <textarea className="form-control" rows="2" value={basicInfo.allergies} onChange={(e) => setBasicInfo({...basicInfo, allergies: e.target.value})}></textarea>
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowBasicInfoModal(false)}>Cancel</button>
                      <button type="submit" className="btn btn-teal">Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {showContactModal && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Edit Parent & Guardian Contact</h5>
                    <button type="button" className="btn-close" onClick={() => setShowContactModal(false)}></button>
                  </div>
                  <form onSubmit={handleContactSubmit}>
                    <div className="modal-body">
                      <h6 className="fw-bold mb-3">Primary Contact</h6>
                      <div className="mb-3">
                        <label className="form-label">Name <span className="text-danger">*</span></label>
                        <input type="text" className="form-control" value={contactInfo.primaryName} onChange={(e) => setContactInfo({...contactInfo, primaryName: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Relation <span className="text-danger">*</span></label>
                        <input type="text" className="form-control" placeholder="e.g., Mother, Father" value={contactInfo.primaryRelation} onChange={(e) => setContactInfo({...contactInfo, primaryRelation: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Phone <span className="text-danger">*</span></label>
                        <input type="tel" className="form-control" value={contactInfo.primaryPhone} onChange={(e) => setContactInfo({...contactInfo, primaryPhone: e.target.value})} required />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Email <span className="text-danger">*</span></label>
                        <input type="email" className="form-control" value={contactInfo.primaryEmail} onChange={(e) => setContactInfo({...contactInfo, primaryEmail: e.target.value})} required />
                      </div>
                      <h6 className="fw-bold mb-3 mt-4">Secondary Contact <span className="text-muted fw-normal">(Optional)</span></h6>
                      <div className="mb-3">
                        <label className="form-label">Name</label>
                        <input type="text" className="form-control" placeholder="Optional" value={contactInfo.secondaryName} onChange={(e) => setContactInfo({...contactInfo, secondaryName: e.target.value})} />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Relation</label>
                        <input type="text" className="form-control" placeholder="Optional" value={contactInfo.secondaryRelation} onChange={(e) => setContactInfo({...contactInfo, secondaryRelation: e.target.value})} />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Phone</label>
                        <input type="tel" className="form-control" placeholder="Optional" value={contactInfo.secondaryPhone} onChange={(e) => setContactInfo({...contactInfo, secondaryPhone: e.target.value})} />
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowContactModal(false)}>Cancel</button>
                      <button type="submit" className="btn btn-teal">Save Changes</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {showGrowthModal && (
            <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Add Growth Measurement</h5>
                    <button type="button" className="btn-close" onClick={() => setShowGrowthModal(false)}></button>
                  </div>
                  <form onSubmit={handleGrowthSubmit}>
                    <div className="modal-body">
                      <div className="mb-3">
                        <label className="form-label">Measurement Date</label>
                        <input 
                          type="date" 
                          className="form-control" 
                          value={growthForm.recordDate}
                          onChange={(e) => setGrowthForm({...growthForm, recordDate: e.target.value})}
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Weight (kg)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          className="form-control" 
                          placeholder="e.g., 7.5"
                          value={growthForm.weight}
                          onChange={(e) => setGrowthForm({...growthForm, weight: e.target.value})}
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Height (cm) - Optional</label>
                        <input 
                          type="number" 
                          step="0.1"
                          className="form-control" 
                          placeholder="e.g., 65.5"
                          value={growthForm.height}
                          onChange={(e) => setGrowthForm({...growthForm, height: e.target.value})}
                        />
                      </div>
                    </div>
                    <div className="modal-footer">
                      <button type="button" className="btn btn-secondary" onClick={() => setShowGrowthModal(false)}>Cancel</button>
                      <button type="submit" className="btn btn-teal">Add Measurement</button>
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

export default ChildProfile
