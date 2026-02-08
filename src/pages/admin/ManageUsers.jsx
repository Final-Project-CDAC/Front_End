import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import AddUserModal from '../../components/modals/AddUserModal'
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa'
import { userAPI } from '../../services/api'
import { toast } from 'react-toastify'

const ManageUsers = () => {
  const [showModal, setShowModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      const response = await userAPI.getAll()
      setUsers(response.data)
    } catch (error) {
      console.error('Error loading users:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (user) => {
    setSelectedUser(user)
    setShowEditModal(true)
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await userAPI.delete(id)
        loadUsers()
      } catch (error) {
        toast.error('Error deleting user')
      }
    }
  }

  const filteredUsers = users.filter(user => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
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
            <h1 className="page-title mb-0">Manage Users</h1>
            <button className="btn btn-teal" onClick={() => setShowModal(true)}>
              <FaPlus className="me-2" /> Add New User
            </button>
          </div>

          <div className="position-relative mb-4">
            <FaSearch className="position-absolute" style={{left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#999'}} />
            <input
              type="text"
              className="form-control ps-5"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="card-custom">
            <div className="table-responsive">
              <table className="table table-custom">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Last Active</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>{user.fullName}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={`status-dot ${user.active ? 'active' : 'inactive'}`}></span>
                        {user.active ? 'Active' : 'Inactive'}
                      </td>
                      <td>{user.lastActive ? new Date(user.lastActive).toLocaleDateString() : 'Never'}</td>
                      <td>
                        <div className="d-flex gap-2">
                          <button className="btn btn-sm btn-outline-primary" onClick={() => handleEdit(user)}>
                            <FaEdit />
                          </button>
                          {user.role !== 'ADMIN' && (
                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(user.id)}>
                              <FaTrash />
                            </button>
                          )}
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

      {showModal && <AddUserModal onClose={() => { setShowModal(false); loadUsers(); }} />}
      
      {showEditModal && selectedUser && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit User</h5>
                <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
              </div>
              <form onSubmit={async (e) => {
                e.preventDefault()
                try {
                  await userAPI.update(selectedUser.id, selectedUser)
                  setShowEditModal(false)
                  loadUsers()
                  toast.success('User updated successfully!')
                } catch (error) {
                  toast.error('Error updating user')
                }
              }}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Full Name</label>
                    <input type="text" className="form-control" value={selectedUser.fullName} onChange={(e) => setSelectedUser({...selectedUser, fullName: e.target.value})} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={selectedUser.email} disabled />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select className="form-select" value={selectedUser.active} onChange={(e) => setSelectedUser({...selectedUser, active: e.target.value === 'true'})}>
                      <option value="true">Active</option>
                      <option value="false">Inactive</option>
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

export default ManageUsers
