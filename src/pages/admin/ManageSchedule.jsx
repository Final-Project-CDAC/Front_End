import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import AddVaccineModal from '../../components/modals/AddVaccineModal'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'
import { vaccineAPI } from '../../services/api'
import { toast } from 'react-toastify'

const ManageSchedule = () => {
  const [showModal, setShowModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [vaccines, setVaccines] = useState([])
  const [selectedVaccine, setSelectedVaccine] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVaccines()
  }, [])

  const loadVaccines = async () => {
    try {
      const response = await vaccineAPI.getAll()
      setVaccines(response.data)
    } catch (error) {
      console.error('Error loading vaccines:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (vaccine) => {
    setSelectedVaccine(vaccine)
    setShowEditModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vaccine?')) {
      try {
        await vaccineAPI.delete(id)
        loadVaccines()
      } catch (error) {
        toast.error('Error deleting vaccine')
      }
    }
  }

  const filteredVaccines = vaccines.filter(vaccine => 
    vaccine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vaccine.ageMilestone.toLowerCase().includes(searchTerm.toLowerCase())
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
            <h1 className="page-title mb-0">Manage Master Vaccination Schedule</h1>
            <button className="btn btn-teal" onClick={() => setShowModal(true)}>
              <FaPlus className="me-2" /> Add New Vaccine Entry
            </button>
          </div>

          <div className="position-relative mb-4">
            <FaSearch className="position-absolute" style={{left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#999'}} />
            <input
              type="text"
              className="form-control ps-5"
              placeholder="Search vaccines or ages..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="card-custom">
            <div className="table-responsive">
              <table className="table table-custom">
                <thead>
                  <tr>
                    <th>Vaccine Name</th>
                    <th>Age Milestone</th>
                    <th>Dose Number</th>
                    <th>Recommended Date Range</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVaccines.map((vaccine) => (
                    <tr key={vaccine.id}>
                      <td>{vaccine.name}</td>
                      <td>{vaccine.ageMilestone}</td>
                      <td>{vaccine.doseNumber}</td>
                      <td>{vaccine.ageInDays} days</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(vaccine)}>
                            <FaEdit />
                          </button>
                          <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(vaccine.id)}>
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

      {showModal && <AddVaccineModal onClose={() => { setShowModal(false); loadVaccines(); }} />}
      
      {showEditModal && selectedVaccine && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Vaccine</h5>
                <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
              </div>
              <form onSubmit={async (e) => {
                e.preventDefault()
                try {
                  await vaccineAPI.update(selectedVaccine.id, {
                    ...selectedVaccine,
                    dateRange: `${selectedVaccine.ageInDays} days`
                  })
                  setShowEditModal(false)
                  loadVaccines()
                  toast.success('Vaccine updated successfully!')
                } catch (error) {
                  toast.error('Error updating vaccine')
                }
              }}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Vaccine Name</label>
                    <input type="text" className="form-control" value={selectedVaccine.name} onChange={(e) => setSelectedVaccine({...selectedVaccine, name: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Age Milestone</label>
                    <input type="text" className="form-control" value={selectedVaccine.ageMilestone} onChange={(e) => setSelectedVaccine({...selectedVaccine, ageMilestone: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Dose Number</label>
                    <input type="text" className="form-control" value={selectedVaccine.doseNumber} onChange={(e) => setSelectedVaccine({...selectedVaccine, doseNumber: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Age in Days</label>
                    <input type="number" className="form-control" value={selectedVaccine.ageInDays} onChange={(e) => setSelectedVaccine({...selectedVaccine, ageInDays: parseInt(e.target.value)})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea className="form-control" rows="2" value={selectedVaccine.description || ''} onChange={(e) => setSelectedVaccine({...selectedVaccine, description: e.target.value})}></textarea>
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

export default ManageSchedule
