import React, { useState } from 'react'
import { vaccineAPI } from '../../services/api'
import { toast } from 'react-toastify'

const AddVaccineModal = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    ageMilestone: '',
    doseNumber: '',
    ageInDays: '',
    description: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name === 'ageMilestone') {
      // Auto-calculate ageInDays based on milestone
      const milestoneMap = {
        'Birth': 0,
        '2 Months': 60,
        '4 Months': 120,
        '6 Months': 180,
        '9 Months': 270,
        '12 Months': 365,
        '15 Months': 455,
        '18 Months': 545,
        '2 Years': 730,
        '4 Years': 1460,
        '6 Years': 2190,
        '11 Years': 4015,
        '12 Years': 4380,
        '16 Years': 5840,
        '18 Years': 6570
      }
      setFormData({
        ...formData,
        [name]: value,
        ageInDays: milestoneMap[value] || ''
      })
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await vaccineAPI.create({
        ...formData,
        dateRange: `${formData.ageInDays} days`
      })
      toast.success('Vaccine added successfully!')
      onClose()
    } catch (error) {
      toast.error('Error adding vaccine: ' + (error.response?.data?.error || 'Please try again'))
    }
  }

  return (
    <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}} onClick={onClose}>
      <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add New Vaccine Entry</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Vaccine Name *</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  className="form-control" 
                  placeholder="e.g., DTaP, HepB, MMR" 
                  required 
                />
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Age Milestone *</label>
                    <select 
                      name="ageMilestone" 
                      value={formData.ageMilestone} 
                      onChange={handleChange} 
                      className="form-select" 
                      required
                    >
                      <option value="">Select age...</option>
                      <option value="Birth">Birth</option>
                      <option value="2 Months">2 Months</option>
                      <option value="4 Months">4 Months</option>
                      <option value="6 Months">6 Months</option>
                      <option value="9 Months">9 Months</option>
                      <option value="12 Months">12 Months</option>
                      <option value="15 Months">15 Months</option>
                      <option value="18 Months">18 Months</option>
                      <option value="2 Years">2 Years</option>
                      <option value="4 Years">4 Years</option>
                      <option value="6 Years">6 Years</option>
                      <option value="11 Years">11 Years</option>
                      <option value="12 Years">12 Years</option>
                      <option value="16 Years">16 Years</option>
                      <option value="18 Years">18 Years</option>
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Dose Number *</label>
                    <input 
                      type="text" 
                      name="doseNumber" 
                      value={formData.doseNumber} 
                      onChange={handleChange} 
                      className="form-control" 
                      placeholder="e.g., Dose 1, Dose 2, Annual" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Age in Days (Auto-calculated)</label>
                <input 
                  type="number" 
                  name="ageInDays" 
                  value={formData.ageInDays} 
                  onChange={handleChange} 
                  className="form-control" 
                  placeholder="Auto-filled based on milestone" 
                  required 
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea 
                  rows={3} 
                  name="description" 
                  value={formData.description} 
                  onChange={handleChange} 
                  className="form-control" 
                  placeholder="Brief description of the vaccine..." 
                />
              </div>

              <div className="d-flex justify-content-end gap-2">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{background: 'var(--primary-teal)', border: 'none'}}>
                  Add Vaccine
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddVaccineModal
