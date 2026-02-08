import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaClock, FaCheckCircle, FaPlus } from 'react-icons/fa'
import { childAPI, appointmentAPI, doctorAPI } from '../../services/api'
import { toast } from 'react-toastify'

const Appointments = () => {
  const [children, setChildren] = useState([])
  const [selectedChild, setSelectedChild] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    childId: '',
    appointmentDate: '',
    appointmentTime: '',
    doctorId: '',
    notes: ''
  })

  useEffect(() => {
    loadChildren()
    loadDoctors()
  }, [])

  useEffect(() => {
    if (selectedChild) {
      loadAppointments(selectedChild.id)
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

  const loadAppointments = async (childId) => {
    try {
      const response = await appointmentAPI.getByChild(childId)
      setAppointments(response.data)
    } catch (error) {
      console.error('Error loading appointments:', error)
    }
  }

  const loadDoctors = async () => {
    try {
      const response = await doctorAPI.getAll()
      setDoctors(response.data)
    } catch (error) {
      console.error('Error loading doctors:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const appointmentData = {
        childId: selectedChild.id,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        doctorId: parseInt(formData.doctorId),
        notes: formData.notes,
        status: 'PENDING'
      }
      await appointmentAPI.create(appointmentData)
      setShowModal(false)
      setFormData({ childId: '', appointmentDate: '', appointmentTime: '', doctorId: '', notes: '' })
      loadAppointments(selectedChild.id)
      toast.success('Appointment request submitted! Admin will confirm shortly.')
    } catch (error) {
      toast.error('Error requesting appointment: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  const pendingAppointments = appointments.filter(a => a.status === 'PENDING')
  const upcomingAppointments = appointments.filter(a => a.status === 'SCHEDULED')
  const pastAppointments = appointments.filter(a => a.status === 'COMPLETED' || a.status === 'CANCELLED')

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
            <h1 className="page-title mb-0">Appointments{selectedChild ? ` for ${selectedChild.fullName}` : ''}</h1>
            {selectedChild && (
              <button className="btn btn-yellow" onClick={() => setShowModal(true)}>
                <FaPlus className="me-2" /> Request Appointment
              </button>
            )}
          </div>

          {children.length === 0 ? (
            <div className="card-custom text-center py-5">
              <h3 className="mb-3">No Children Added Yet</h3>
              <p className="text-muted">Add a child first to request appointments</p>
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

              {pendingAppointments.length > 0 && (
                <>
                  <h4 className="fw-bold mb-3">Pending Requests</h4>
                  {pendingAppointments.map(apt => (
                    <div key={apt.id} className="vaccine-card upcoming d-flex gap-3 mb-4">
                      <div className="vaccine-icon upcoming-icon">
                        <FaClock />
                      </div>
                      <div className="flex-grow-1">
                        <h5 className="fw-bold mb-2">Appointment Request (Awaiting Admin Confirmation)</h5>
                        <p className="mb-1"><strong>Requested Date:</strong> {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                        <p className="mb-1"><strong>Requested Time:</strong> {apt.appointmentTime}</p>
                        <p className="mb-1"><strong>Doctor:</strong> {apt.doctorName}</p>
                        {apt.notes && <p className="mb-0"><strong>Notes:</strong> {apt.notes}</p>}
                        <span className="badge bg-warning text-dark mt-2">Pending Admin Approval</span>
                      </div>
                    </div>
                  ))}
                </>
              )}

              <h4 className="fw-bold mb-3 mt-5">Upcoming Appointments</h4>
              
              {upcomingAppointments.length === 0 ? (
                <div className="card-custom text-center py-4 mb-4">
                  <p className="text-muted mb-0">No upcoming appointments</p>
                </div>
              ) : (
                upcomingAppointments.map(apt => (
                  <div key={apt.id} className="vaccine-card due-soon d-flex gap-3 mb-4">
                    <div className="vaccine-icon due-soon-icon">
                      <FaClock />
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-2">Confirmed Appointment</h5>
                      <p className="mb-1"><strong>Date:</strong> {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                      <p className="mb-1"><strong>Time:</strong> {apt.appointmentTime}</p>
                      <p className="mb-1"><strong>Doctor:</strong> {apt.doctorName}</p>
                      {apt.notes && <p className="mb-0"><strong>Notes:</strong> {apt.notes}</p>}
                      <span className="badge bg-success mt-2">Confirmed by Admin</span>
                    </div>
                  </div>
                ))
              )}

              <h4 className="fw-bold mb-3 mt-5">Past Appointments</h4>
              
              {pastAppointments.length === 0 ? (
                <div className="card-custom text-center py-4">
                  <p className="text-muted mb-0">No past appointments</p>
                </div>
              ) : (
                pastAppointments.map(apt => (
                  <div key={apt.id} className="vaccine-card completed d-flex gap-3 mb-3">
                    <div className="vaccine-icon completed-icon">
                      <FaCheckCircle />
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="fw-bold mb-2">Appointment ({apt.status})</h5>
                      <p className="mb-1"><strong>Date:</strong> {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                      <p className="mb-1"><strong>Doctor:</strong> {apt.doctorName}</p>
                      {apt.summary && <p className="mb-0"><strong>Summary:</strong> {apt.summary}</p>}
                    </div>
                  </div>
                ))
              )}
            </>
          )}

          <HelpButton />
        </main>
      </div>

      {showModal && selectedChild && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Request Appointment</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Select Doctor</label>
                    <select 
                      className="form-select" 
                      value={formData.doctorId}
                      onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                      required
                    >
                      <option value="">Choose doctor...</option>
                      {doctors.map(doctor => (
                        <option key={doctor.id} value={doctor.id}>
                          {doctor.name} - {doctor.specialization}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Preferred Date</label>
                    <input 
                      type="date" 
                      className="form-control" 
                      value={formData.appointmentDate}
                      onChange={(e) => setFormData({...formData, appointmentDate: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Preferred Time</label>
                    <input 
                      type="time" 
                      className="form-control" 
                      value={formData.appointmentTime}
                      onChange={(e) => setFormData({...formData, appointmentTime: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Notes (Optional)</label>
                    <textarea 
                      className="form-control" 
                      rows="3"
                      placeholder="Any specific concerns or requirements..."
                      value={formData.notes}
                      onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    ></textarea>
                  </div>
                  <div className="alert alert-info">
                    <small>Your appointment request will be reviewed by admin who will confirm the doctor availability.</small>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-teal">Submit Request</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Appointments
