import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { FaArrowUp } from 'react-icons/fa'
import { adminAPI } from '../../services/api'

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      const [statsRes, activitiesRes] = await Promise.all([
        adminAPI.getDashboardStats(),
        adminAPI.getRecentActivities()
      ])
      setStats(statsRes.data)
      setActivities(activitiesRes.data)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <Header isAdmin={true} />
      <div className="d-flex">
        <Sidebar isAdmin={true} />
        <main className="dashboard-content">
          <h1 className="page-title">System Overview</h1>

          <div className="row g-3 mb-4">
            <div className="col-lg-4">
              <div className="stat-card teal">
                <h5>Total Parents</h5>
                <div className="stat-value">
                  {stats?.totalParents || 0}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="stat-card yellow">
                <h5>Total Children Tracked</h5>
                <div className="stat-value">
                  {stats?.totalChildren || 0}
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="stat-card blue">
                <h5>Vaccinations Recorded</h5>
                <div className="stat-value">
                  {stats?.totalVaccinationRecords || 0}
                </div>
                <p className="mb-0" style={{fontSize: '0.9rem'}}>{stats?.completedVaccinations || 0} completed</p>
              </div>
            </div>
          </div>

          <div className="card-custom">
            <h4 className="fw-bold mb-3">Recent System Activity</h4>
            {activities.length === 0 ? (
              <p className="text-muted">No recent activities</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-custom">
                  <thead>
                    <tr>
                      <th>Date & Time</th>
                      <th>Activity Type</th>
                      <th>Description</th>
                      <th>User</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activities.map((activity) => (
                      <tr key={activity.id}>
                        <td>{formatDate(activity.timestamp)}</td>
                        <td>
                          <span className="badge bg-primary">{activity.activityType}</span>
                        </td>
                        <td>{activity.description}</td>
                        <td>{activity.userEmail || 'System'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
