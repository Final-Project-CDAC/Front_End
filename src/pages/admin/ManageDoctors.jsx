import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'
import { doctorAPI } from '../../services/api'
import { toast } from 'react-toastify'

const ManageDoctors = () => {
  const [showModal, setShowModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [doctors, setDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    specialization: 'Pediatrician',
    phone: '',
    email: '',
    status: 'ACTIVE'
  })

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    try {
      const response = await doctorAPI.getAllAdmin()
      setDoctors(response.data)
    } catch (error) {
      console.error('Error loading doctors:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (doctor) => {
    setSelectedDoctor(doctor)
    setShowEditModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      try {
        await doctorAPI.delete(id)
        loadDoctors()
      } catch (error) {
        toast.error('Error deleting doctor')
      }
    }
  }

  const handleAdd = async (e) => {
    e.preventDefault()
    try {
      await doctorAPI.create(formData)
      setShowModal(false)
      setFormData({ name: '', specialization: 'Pediatrician', phone: '', email: '', status: 'ACTIVE' })
      loadDoctors()
      toast.success('Doctor added successfully!')
    } catch (error) {
      toast.error('Error adding doctor')
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await doctorAPI.update(selectedDoctor.id, selectedDoctor)
      setShowEditModal(false)
      loadDoctors()
      toast.success('Doctor updated successfully!')
    } catch (error) {
      toast.error('Error updating doctor')
    }
  }

  const filteredDoctors = doctors.filter(doctor => 
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <Header isAdmin={true} />
      <div className="d-flex">
        <Sidebar isAdmin={true} />
        <main className="dashboard-content">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="page-title mb-0">Manage Doctors</h1>
            <button className="btn btn-teal" onClick={() => setShowModal(true)}>
              <FaPlus className="me-2" /> Add New Doctor
            </button>
          </div>

          <div className="position-relative mb-4">
            <FaSearch className="position-absolute" style={{left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#999'}} />
            <input
              type="text"
              className="form-control ps-5"
              placeholder="Search doctors by name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="card-custom">
            <div className="table-responsive">
              <table className="table table-custom">
                <thead>
                  <tr>
                    <th>Doctor Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDoctors.map((doctor) => (
                    <tr key={doctor.id}>
                      <td>{doctor.name}</td>
                      <td>{doctor.phone}</td>
                      <td>{doctor.email}</td>
                      <td>
                        <span className={`badge ${doctor.status === 'ACTIVE' ? 'bg-success' : 'bg-secondary'}`}>
                          {doctor.status}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(doctor)}>
                            <FaEdit />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(doctor.id)}>
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <HelpButton />
        </main>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Doctor</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleAdd}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Doctor Name</label>
                    <input type="text" className="form-control" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Specialization</label>
                    <input type="text" className="form-control" value="Pediatrician" disabled />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-teal">Add Doctor</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
      
      {showEditModal && selectedDoctor && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Doctor</h5>
                <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
              </div>
              <form onSubmit={handleUpdate}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Doctor Name</label>
                    <input type="text" className="form-control" value={selectedDoctor.name} onChange={(e) => setSelectedDoctor({...selectedDoctor, name: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Specialization</label>
                    <input type="text" className="form-control" value="Pediatrician" disabled />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" value={selectedDoctor.phone} onChange={(e) => setSelectedDoctor({...selectedDoctor, phone: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={selectedDoctor.email} onChange={(e) => setSelectedDoctor({...selectedDoctor, email: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select className="form-select" value={selectedDoctor.status} onChange={(e) => setSelectedDoctor({...selectedDoctor, status: e.target.value})}>
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                    </select>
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
    </div>
  )
}

export default ManageDoctors
