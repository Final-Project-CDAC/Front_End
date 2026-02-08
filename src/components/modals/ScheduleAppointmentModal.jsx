import React, { useState } from 'react'
import { appointmentAPI } from '../../services/api'
import { toast } from 'react-toastify'

const ScheduleAppointmentModal = ({ childId, onClose }) => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    doctor: '',
    location: '',
    notes: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await appointmentAPI.create({
        childId: childId,
        appointmentDate: formData.date,
        appointmentTime: formData.time,
        doctorName: formData.doctor,
        location: formData.location,
        notes: formData.notes,
        status: 'SCHEDULED'
      })
      toast.success('Appointment scheduled successfully!')
      onClose()
    } catch (error) {
      toast.error('Error scheduling appointment: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} onClick={onClose}>
      <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Schedule New Appointment</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Date</label>
                    <input 
                      type="date" 
                      name="date" 
                      value={formData.date} 
                      onChange={handleChange} 
                      className="form-control" 
                      required 
                    />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Time</label>
                    <input 
                      type="time" 
                      name="time" 
                      value={formData.time} 
                      onChange={handleChange} 
                      className="form-control" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Doctor Name</label>
                <input 
                  type="text" 
                  name="doctor" 
                  value={formData.doctor} 
                  onChange={handleChange} 
                  className="form-control" 
                  placeholder="e.g., Dr. Emily Chen"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Location</label>
                <input 
                  type="text" 
                  name="location" 
                  value={formData.location} 
                  onChange={handleChange} 
                  className="form-control" 
                  placeholder="e.g., Sunnyvale Pediatrics"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Notes (Optional)</label>
                <textarea 
                  rows={3} 
                  name="notes" 
                  value={formData.notes} 
                  onChange={handleChange} 
                  className="form-control" 
                  placeholder="Any special notes or concerns..." 
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{background: 'var(--primary-teal)', border: 'none'}}>
                  Schedule Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScheduleAppointmentModal
