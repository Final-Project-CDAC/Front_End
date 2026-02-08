import React, { useState, useEffect } from 'react'
import Header from '../../components/common/Header'
import Sidebar from '../../components/common/Sidebar'
import HelpButton from '../../components/common/HelpButton'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { FaDownload } from 'react-icons/fa'
import { adminAPI } from '../../services/api'

const Reports = () => {
  const [coverageData, setCoverageData] = useState([])
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadReportsData()
  }, [])

  const loadReportsData = async () => {
    try {
      const [coverageRes, summaryRes] = await Promise.all([
        adminAPI.getVaccinationCoverage(),
        adminAPI.getReportsSummary()
      ])
      setCoverageData(coverageRes.data)
      setSummary(summaryRes.data)
    } catch (error) {
      console.error('Error loading reports:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusData = () => {
    if (!coverageData.length) return []
    const data = coverageData[0]
    return [
      { name: 'Completed', value: data.completed, color: '#5eb3b3' },
      { name: 'Overdue', value: data.overdue, color: '#ff6b6b' },
      { name: 'Due Soon', value: data.dueSoon, color: '#ffd966' },
      { name: 'Upcoming', value: data.upcoming, color: '#95e1d3' }
    ]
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
          <h1 className="page-title">System Reports & Analytics</h1>

          <div className="row g-4 mb-4">
            <div className="col-lg-3">
              <div className="stat-card teal">
                <h5>Total Children</h5>
                <div className="stat-value">{summary?.totalChildren || 0}</div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="stat-card blue">
                <h5>Total Vaccinations</h5>
                <div className="stat-value">{summary?.totalVaccinations || 0}</div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="stat-card green">
                <h5>Completed</h5>
                <div className="stat-value">{summary?.completedVaccinations || 0}</div>
              </div>
            </div>
            <div className="col-lg-3">
              <div className="stat-card red">
                <h5>Overdue</h5>
                <div className="stat-value">{summary?.overdueVaccinations || 0}</div>
              </div>
            </div>
          </div>

          <div className="row g-4 mb-4">
            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-3">Vaccination Status Distribution</h5>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={getStatusData()}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {getStatusData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="card-custom">
                <h5 className="fw-bold mb-3">Vaccination Status Breakdown</h5>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={getStatusData()}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="value" fill="#5eb3b3">
                      {getStatusData().map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="card-custom">
            <h4 className="fw-bold mb-4">Quick Actions</h4>
            <div className="row g-3">
              <div className="col-lg-6">
                <button className="btn btn-teal w-100">
                  <FaDownload className="me-2" /> Export Vaccination Report
                </button>
              </div>
              <div className="col-lg-6">
                <button className="btn btn-outline-secondary w-100">
                  <FaDownload className="me-2" /> Export User Report
                </button>
              </div>
            </div>
          </div>

          <HelpButton />
        </main>
      </div>
    </div>
  )
}

export default Reports
