import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaCheckCircle, FaClock, FaCalendarAlt, FaList, FaPlus } from 'react-icons/fa'
import { childAPI, vaccinationAPI } from '../../services/api'

const VaccinationSchedule = () => {
  const [view, setView] = useState('list')
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [vaccinations, setVaccinations] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')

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

  const getFilteredVaccinations = () => {
    if (filterStatus === 'all') return vaccinations
    return vaccinations.filter(v => v.status === filterStatus.toUpperCase())
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'COMPLETED': return <FaCheckCircle />
      case 'OVERDUE': return <FaClock />
      case 'DUE_SOON': return <FaClock />
      case 'UPCOMING': return <FaCalendarAlt />
      default: return <FaCalendarAlt />
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'COMPLETED': return 'Completed'
      case 'OVERDUE': return 'Overdue'
      case 'DUE_SOON': return 'Due Soon'
      case 'UPCOMING': return 'Upcoming'
      default: return status
    }
  }

  const getCalendarData = () => {
    const months = {}
    vaccinations.forEach(vac => {
      const date = new Date(vac.dueDate)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
      if (!months[monthKey]) {
        months[monthKey] = []
      }
      months[monthKey].push(vac)
    })
    return months
  }

  const getMonthName = (monthKey) => {
    const [year, month] = monthKey.split('-')
    const date = new Date(year, parseInt(month) - 1)
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  }

  if (loading) {
    return <div>Loading...</div>
  }

  if (children.length === 0) {
    return (
      <div>
        <Header />
        <div className="d-flex">
          <Sidebar />
          <main className="dashboard-content">
            <h1 className="page-title">Vaccination Schedule</h1>
            <div className="card-custom text-center py-5">
              <h4 className="mb-3">No Children Added Yet</h4>
              <p className="text-muted mb-4">Add a child to view their vaccination schedule</p>
              <button className="btn btn-yellow" onClick={() => window.location.href = '/parent/dashboard'}>
                <FaPlus className="me-2" /> Add Child
              </button>
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Header />
      <div className="d-flex">
        <Sidebar />
        <main className="dashboard-content">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="page-title mb-0">Vaccination Schedule{selectedChild ? ` - ${selectedChild.fullName}` : ''}</h1>
            <div className="d-flex align-items-center gap-3">
              <div className="d-flex gap-2">
                <button 
                  className={`btn ${view === 'list' ? 'btn-teal' : 'btn-outline-secondary'}`}
                  onClick={() => setView('list')}
                >
                  <FaList className="me-2" /> List View
                </button>
                <button 
                  className={`btn ${view === 'calendar' ? 'btn-teal' : 'btn-outline-secondary'}`}
                  onClick={() => setView('calendar')}
                >
                  <FaCalendarAlt className="me-2" /> Calendar View
                </button>
              </div>
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-md-6">
              <div className="card-custom">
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
            </div>
            <div className="col-md-6">
              <div className="card-custom">
                <label className="form-label fw-bold">Filter by Status</label>
                <select 
                  className="form-select" 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Vaccinations</option>
                  <option value="completed">Completed</option>
                  <option value="due_soon">Due Soon</option>
                  <option value="overdue">Overdue</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>
          </div>

          {view === 'list' ? (
            <div>
              {getFilteredVaccinations().length === 0 ? (
                <div className="card-custom text-center py-4">
                  <p className="text-muted">No vaccinations found for the selected filter</p>
                </div>
              ) : (
                getFilteredVaccinations().map((vaccine, index) => (
                  <div key={index} className={`vaccine-card ${vaccine.status.toLowerCase().replace('_', '-')} d-flex align-items-center gap-3 mb-3`}>
                    <div className={`vaccine-icon ${vaccine.status.toLowerCase().replace('_', '-')}-icon`}>
                      {getStatusIcon(vaccine.status)}
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-1">
                        {vaccine.vaccineName} - {vaccine.ageMilestone}
                      </h5>
                      <p className="mb-1">
                        <strong>Status:</strong> {getStatusLabel(vaccine.status)}
                      </p>
                      <p className={`mb-0 ${vaccine.status === 'OVERDUE' ? 'text-danger fw-bold' : ''}`}>
                        {vaccine.status === 'COMPLETED' 
                          ? `Given on: ${new Date(vaccine.givenDate).toLocaleDateString()}`
                          : `Due: ${new Date(vaccine.dueDate).toLocaleDateString()}`
                        }
                      </p>
                      {vaccine.notes && (
                        <p className="mb-0 text-muted small mt-1">
                          <strong>Notes:</strong> {vaccine.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div>
              {Object.keys(getCalendarData()).length === 0 ? (
                <div className="card-custom text-center py-4">
                  <p className="text-muted">No vaccinations scheduled</p>
                </div>
              ) : (
                Object.keys(getCalendarData()).sort().map(monthKey => (
                  <div key={monthKey} className="card-custom mb-4">
                    <h4 className="fw-bold mb-3">{getMonthName(monthKey)}</h4>
                    <div className="row g-3">
                      {getCalendarData()[monthKey].map((vaccine, index) => (
                        <div key={index} className="col-md-6">
                          <div className={`p-3 border rounded ${vaccine.status.toLowerCase().replace('_', '-')}`} style={{borderWidth: '2px'}}>
                            <div className="d-flex align-items-start gap-2 mb-2">
                              <div className={`vaccine-icon ${vaccine.status.toLowerCase().replace('_', '-')}-icon`} style={{width: '40px', height: '40px', fontSize: '1.2rem'}}>
                                {getStatusIcon(vaccine.status)}
                              </div>
                              <div className="flex-grow-1">
                                <h6 className="fw-bold mb-1">{vaccine.vaccineName}</h6>
                                <p className="mb-1 small">{vaccine.ageMilestone}</p>
                                <p className="mb-1 small">
                                  <strong>{vaccine.status === 'COMPLETED' ? 'Given:' : 'Due:'}</strong> {new Date(vaccine.status === 'COMPLETED' ? vaccine.givenDate : vaccine.dueDate).toLocaleDateString()}
                                </p>
                                <span className={`badge ${
                                  vaccine.status === 'COMPLETED' ? 'bg-success' :
                                  vaccine.status === 'OVERDUE' ? 'bg-danger' :
                                  vaccine.status === 'DUE_SOON' ? 'bg-warning text-dark' :
                                  'bg-secondary'
                                }`}>
                                  {getStatusLabel(vaccine.status)}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default VaccinationSchedule
