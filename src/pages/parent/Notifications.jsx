import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaBell, FaSyringe, FaCalendarAlt, FaInfoCircle, FaTrash } from 'react-icons/fa'
import { notificationAPI } from '../../services/api'
import { toast } from 'react-toastify'

const Notifications = () => {
  const [notifications, setNotifications] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadNotifications()
  }, [])

  const loadNotifications = async () => {
    try {
      const response = await notificationAPI.getAll()
      setNotifications(Array.isArray(response.data) ? response.data : [])
    } catch (error) {
      console.error('Error loading notifications:', error)
      setNotifications([])
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAsRead = async (id) => {
    try {
      await notificationAPI.markAsRead(id)
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, isRead: true } : n
      ))
    } catch (error) {
      toast.error('Error marking notification as read')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this notification?')) return
    try {
      await notificationAPI.delete(id)
      setNotifications(notifications.filter(n => n.id !== id))
    } catch (error) {
      toast.error('Error deleting notification')
    }
  }

  const getIcon = (type) => {
    if (type.includes('VACCINATION')) return <FaSyringe className="text-primary" />
    if (type.includes('APPOINTMENT')) return <FaCalendarAlt className="text-success" />
    return <FaInfoCircle className="text-info" />
  }

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.isRead
    if (filter === 'vaccination') return n.type.includes('VACCINATION')
    if (filter === 'appointment') return n.type.includes('APPOINTMENT')
    return true
  })

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <Header />
      <div className="d-flex">
        <Sidebar />
        <main className="dashboard-content">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="page-title">Notifications</h1>
            <div className="d-flex gap-2">
              <button 
                className={`btn btn-sm ${filter === 'all' ? 'btn-teal' : 'btn-outline-secondary'}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button 
                className={`btn btn-sm ${filter === 'unread' ? 'btn-teal' : 'btn-outline-secondary'}`}
                onClick={() => setFilter('unread')}
              >
                Unread
              </button>
              <button 
                className={`btn btn-sm ${filter === 'vaccination' ? 'btn-teal' : 'btn-outline-secondary'}`}
                onClick={() => setFilter('vaccination')}
              >
                Vaccinations
              </button>
              <button 
                className={`btn btn-sm ${filter === 'appointment' ? 'btn-teal' : 'btn-outline-secondary'}`}
                onClick={() => setFilter('appointment')}
              >
                Appointments
              </button>
            </div>
          </div>

          <div className="card-custom">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <FaBell size={50} className="mb-3" />
                <p>No notifications to display</p>
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {filteredNotifications.map(notification => (
                  <div 
                    key={notification.id}
                    className={`list-group-item ${!notification.isRead ? 'bg-light' : ''}`}
                    style={{cursor: 'pointer'}}
                  >
                    <div className="d-flex align-items-start">
                      <div className="me-3 mt-1">
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-grow-1" onClick={() => !notification.isRead && handleMarkAsRead(notification.id)}>
                        <div className="d-flex justify-content-between align-items-start">
                          <div>
                            <h6 className="mb-1 fw-bold">{notification.title}</h6>
                            <p className="mb-1 text-muted">{notification.message}</p>
                            <small className="text-muted">{new Date(notification.createdAt).toLocaleString()}</small>
                          </div>
                          <div className="d-flex gap-2">
                            {!notification.isRead && (
                              <span className="badge bg-primary">New</span>
                            )}
                            <button 
                              className="btn btn-sm btn-outline-danger"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDelete(notification.id)
                              }}
                            >
                              <FaTrash size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default Notifications
