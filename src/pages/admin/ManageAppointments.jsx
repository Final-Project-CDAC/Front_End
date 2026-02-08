import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'
import { userAPI, appointmentAPI, doctorAPI } from '../../services/api'
import { toast } from 'react-toastify'

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [parents, setParents] = useState([])
  const [doctors, setDoctors] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingAppointment, setEditingAppointment] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')
  const [formData, setFormData] = useState({
    childId: '',
    appointmentDate: '',
    appointmentTime: '',
    doctorId: '',
    notes: ''
  })

  useEffect(() => {
    loadAppointments()
    loadParents()
    loadDoctors()
  }, [])

  const loadAppointments = async () => {
    try {
      const response = await appointmentAPI.getAllAdmin()
      setAppointments(response.data)
    } catch (error) {
      console.error('Error loading appointments:', error)
    }
  }

  const loadParents = async () => {
    try {
      const response = await userAPI.getAll()
      const parentUsers = response.data.filter(u => u.role === 'PARENT')
      setParents(parentUsers)
    } catch (error) {
      console.error('Error loading parents:', error)
    }
  }

  const loadDoctors = async () => {
    try {
      const response = await doctorAPI.getAllAdmin()
      setDoctors(response.data)
    } catch (error) {
      console.error('Error loading doctors:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const appointmentData = {
        childId: editingAppointment ? editingAppointment.childId : parseInt(formData.childId),
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        doctorId: parseInt(formData.doctorId),
        notes: formData.notes,
        status: 'SCHEDULED'
      }

      if (editingAppointment) {
        await appointmentAPI.update(editingAppointment.id, appointmentData)
      } else {
        await appointmentAPI.create(appointmentData)
      }
      
      setShowModal(false)
      setEditingAppointment(null)
      setFormData({ childId: '', appointmentDate: '', appointmentTime: '', doctorId: '', notes: '' })
      loadAppointments()
      toast.success(editingAppointment?.status === 'PENDING' ? 'Appointment confirmed successfully!' : 'Appointment saved successfully!')
    } catch (error) {
      toast.error('Error saving appointment: ' + (error.response?.data?.error || error.response?.data?.message || 'Please try again'))
    }
  }

  const handleEdit = (appointment) => {
    setEditingAppointment(appointment)
    setFormData({
      childId: appointment.childId,
      appointmentDate: appointment.appointmentDate,
      appointmentTime: appointment.appointmentTime,
      doctorId: appointment.doctorId || '',
      notes: appointment.notes || ''
    })
    setShowModal(true)
  }

  const handleMarkComplete = async (id) => {
    if (!window.confirm('Mark this appointment as completed?')) return
    try {
      const appointment = appointments.find(a => a.id === id)
      await appointmentAPI.update(id, { ...appointment, status: 'COMPLETED' })
      loadAppointments()
      toast.success('Appointment marked as completed!')
    } catch (error) {
      toast.error('Error updating appointment')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this appointment?')) return
    try {
      await appointmentAPI.delete(id)
      loadAppointments()
    } catch (error) {
      toast.error('Error deleting appointment')
    }
  }

  const filteredAppointments = filterStatus === 'all' 
    ? appointments 
    : appointments.filter(a => a.status === filterStatus.toUpperCase())

  const pendingCount = appointments.filter(a => a.status === 'PENDING').length

  return (
    <div>
      <Header isAdmin={true} />
      <div className="d-flex">
        <Sidebar isAdmin={true} />
        <main className="dashboard-content">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="page-title">
              Manage Appointments 
              {pendingCount > 0 && <span className="badge bg-warning text-dark ms-2">{pendingCount} Pending</span>}
            </h1>
          </div>

          <div className="card-custom mb-4">
            <label className="form-label fw-bold">Filter by Status</label>
            <select 
              className="form-select" 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Appointments</option>
              <option value="pending">Pending Requests</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="card-custom">
            <table className="table">
              <thead>
                <tr>
                  <th>Child Name</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Doctor</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map(apt => (
                  <tr key={apt.id}>
                    <td>{apt.childName}</td>
                    <td>{new Date(apt.appointmentDate).toLocaleDateString()}</td>
                    <td>{apt.appointmentTime}</td>
                    <td>{apt.doctorName || 'Not assigned'}</td>
                    <td>
                      <span className={`badge bg-${
                        apt.status === 'PENDING' ? 'warning text-dark' :
                        apt.status === 'SCHEDULED' ? 'primary' : 'secondary'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td>
                      {apt.status === 'PENDING' ? (
                        <button className="btn btn-sm btn-success me-2" onClick={() => handleEdit(apt)}>
                          <FaEdit /> Confirm
                        </button>
                      ) : apt.status === 'SCHEDULED' ? (
                        <>
                          <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(apt)}>
                            <FaEdit />
                          </button>
                          <button className="btn btn-sm btn-success me-2" onClick={() => handleMarkComplete(apt.id)}>
                            Complete
                          </button>
                        </>
                      ) : (
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(apt)}>
                          <FaEdit />
                        </button>
                      )}
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(apt.id)}>
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <HelpButton />
        </main>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingAppointment ? (editingAppointment.status === 'PENDING' ? 'Confirm Appointment Request' : 'Edit Appointment') : 'Schedule Appointment'}
                </h5>
                <button className="btn-close" onClick={() => {
                  setShowModal(false)
                  setEditingAppointment(null)
                  setFormData({ childId: '', appointmentDate: '', appointmentTime: '', doctorId: '', notes: '' })
                }}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  {editingAppointment?.status === 'PENDING' && (
                    <div className="alert alert-warning">
                      <strong>Parent Request:</strong> This is a pending appointment request from a parent. Please confirm doctor availability.
                    </div>
                  )}
                  <div className="mb-3">
                    <label className="form-label">Select Child</label>
                    <select name="childId" value={formData.childId} onChange={handleChange} className="form-select" required disabled={!!editingAppointment}>
                      <option value="">Choose child...</option>
                      {parents.map(parent => 
                        parent.children?.map(child => (
                          <option key={child.id} value={child.id}>{child.fullName} (Parent: {parent.fullName})</option>
                        ))
                      )}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input type="date" name="appointmentDate" value={formData.appointmentDate} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Time</label>
                    <input type="time" name="appointmentTime" value={formData.appointmentTime} onChange={handleChange} className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Doctor</label>
                    <select name="doctorId" value={formData.doctorId} onChange={handleChange} className="form-select" required>
                      <option value="">Choose doctor...</option>
                      {doctors.map(doctor => (
                        <option key={doctor.id} value={doctor.id}>{doctor.name} - {doctor.specialization}</option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Notes</label>
                    <textarea name="notes" value={formData.notes} onChange={handleChange} className="form-control" rows="3"></textarea>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => {
                    setShowModal(false)
                    setEditingAppointment(null)
                    setFormData({ childId: '', appointmentDate: '', appointmentTime: '', doctorId: '', notes: '' })
                  }}>Cancel</button>
                  <button type="submit" className="btn btn-teal">
                    {editingAppointment?.status === 'PENDING' ? 'Confirm Appointment' : 'Save Appointment'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ManageAppointments
