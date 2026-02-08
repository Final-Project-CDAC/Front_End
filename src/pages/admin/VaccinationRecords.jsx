import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaSearch, FaSyringe, FaTrash } from 'react-icons/fa'
import { vaccinationAPI, childAPI } from '../../services/api'
import { toast } from 'react-toastify'

const VaccinationRecords = () => {
  const [childRecords, setChildRecords] = useState([])
  const [filteredRecords, setFilteredRecords] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadRecords()
  }, [])

  useEffect(() => {
    filterRecords()
  }, [searchTerm, childRecords])

  const loadRecords = async () => {
    try {
      const response = await vaccinationAPI.getAllAdmin()
      console.log('Vaccination records response:', response.data)
      
      // Group records by child
      const grouped = response.data.reduce((acc, record) => {
        if (!acc[record.childId]) {
          acc[record.childId] = {
            childId: record.childId,
            childName: record.childName,
            childAge: record.childAge,
            parentName: record.parentName,
            parentEmail: record.parentEmail,
            records: []
          }
        }
        acc[record.childId].records.push(record)
        return acc
      }, {})
      
      // Convert to array and calculate status
      const childArray = Object.values(grouped).map(child => {
        const overdue = child.records.find(r => r.status === 'OVERDUE')
        const dueSoon = child.records.find(r => r.status === 'DUE_SOON')
        const upcoming = child.records.find(r => r.status === 'UPCOMING')
        
        let statusText = ''
        let dueVaccineId = null
        
        if (overdue) {
          statusText = `Due: ${overdue.vaccineName}`
          dueVaccineId = overdue.id
        } else if (dueSoon) {
          statusText = `Due: ${dueSoon.vaccineName}`
          dueVaccineId = dueSoon.id
        } else if (upcoming) {
          statusText = `Next: ${upcoming.vaccineName}`
        } else {
          statusText = 'All Complete'
        }
        
        return { ...child, statusText, dueVaccineId }
      })
      
      setChildRecords(childArray)
    } catch (error) {
      console.error('Error loading records:', error)
      toast.error('Error loading vaccination records: ' + (error.response?.data?.error || error.message))
    } finally {
      setLoading(false)
    }
  }

  const filterRecords = () => {
    if (!searchTerm) {
      setFilteredRecords(childRecords)
      return
    }
    
    const filtered = childRecords.filter(child => 
      child.childName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      child.parentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      child.parentEmail?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    
    setFilteredRecords(filtered)
  }

  const handleVaccinate = async (child) => {
    if (!child.dueVaccineId) {
      toast.warning('No vaccination due for this child')
      return
    }
    
    if (!window.confirm(`Mark vaccination as given for ${child.childName}?`)) return
    
    try {
      const today = new Date().toISOString().split('T')[0]
      await vaccinationAPI.markAsGiven(child.dueVaccineId, today)
      loadRecords()
      toast.success('Vaccination marked as completed!')
    } catch (error) {
      toast.error('Error updating vaccination status')
    }
  }

  const handleDelete = async (childId) => {
    if (!window.confirm('Delete all vaccination records for this child?')) return
    
    try {
      await childAPI.delete(childId)
      loadRecords()
      toast.success('Child and vaccination records deleted successfully!')
    } catch (error) {
      toast.error('Error deleting records: ' + (error.response?.data?.error || error.message))
    }
  }

  const calculateAge = (ageInMonths) => {
    if (!ageInMonths) return 'N/A'
    const years = Math.floor(ageInMonths / 12)
    const months = ageInMonths % 12
    if (years > 0) {
      return months > 0 ? `${years}y ${months}m` : `${years}y`
    }
    return `${months}m`
  }

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <Header isAdmin={true} />
      <div className="d-flex">
        <Sidebar isAdmin={true} />
        <main className="dashboard-content">
          <h1 className="page-title mb-4">Vaccination Records</h1>

          <div className="card-custom mb-4">
            <div className="input-group">
              <span className="input-group-text"><FaSearch /></span>
              <input
                type="text"
                className="form-control"
                placeholder="Search by child name, parent name, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="card-custom">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Child Name</th>
                    <th>Age</th>
                    <th>Parent Name</th>
                    <th>Parent Email</th>
                    <th>Vaccination Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center text-muted py-4">
                        No vaccination records found
                      </td>
                    </tr>
                  ) : (
                    filteredRecords.map(child => (
                      <tr key={child.childId}>
                        <td className="fw-bold">{child.childName}</td>
                        <td>{calculateAge(child.childAge)}</td>
                        <td>{child.parentName}</td>
                        <td>{child.parentEmail}</td>
                        <td>
                          <span className={`badge ${
                            child.statusText.startsWith('Due:') ? 'bg-warning' :
                            child.statusText.startsWith('Next:') ? 'bg-info' :
                            'bg-success'
                          }`}>
                            {child.statusText}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex gap-2">
                            {child.dueVaccineId && (
                              <button 
                                className="btn btn-sm btn-success"
                                onClick={() => handleVaccinate(child)}
                                title="Mark as vaccinated"
                              >
                                <FaSyringe /> Vaccinate
                              </button>
                            )}
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => handleDelete(child.childId)}
                              title="Delete child records"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default VaccinationRecords
