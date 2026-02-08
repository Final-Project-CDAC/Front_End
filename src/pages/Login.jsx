import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaShieldAlt } from 'react-icons/fa'
import { authAPI } from '../services/api'
import { toast } from 'react-toastify'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await authAPI.login(formData)
      const { role, email, fullName } = response.data
      
      sessionStorage.setItem('userRole', role)
      sessionStorage.setItem('userEmail', email)
      sessionStorage.setItem('userName', fullName)
      
      toast.success('Login successful!')
      
      if (role === 'ADMIN') {
        navigate('/admin/dashboard')
      } else {
        navigate('/parent/dashboard')
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-card">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="auth-logo" onClick={() => navigate('/')} style={{cursor: 'pointer'}}>
                <FaShieldAlt className="logo-icon-auth" />
                <span className="logo-text-auth">TinyGuard</span>
              </div>

              <h1 className="auth-title">Welcome Back to TinyGuard</h1>
              <p className="auth-subtitle">Sign in to view your child's schedule and stay on track.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control auth-input"
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control auth-input"
                    required
                  />
                </div>

                <div className="text-end mb-3">
                  <a href="#forgot" className="text-primary text-decoration-none">Forgot Password?</a>
                </div>

                <button type="submit" className="btn btn-teal w-100 btn-auth mb-3" disabled={loading}>
                  {loading ? 'Logging in...' : 'Log In'}
                </button>

                <p className="text-center text-muted">
                  Don't have an account? <span className="text-primary" style={{cursor: 'pointer'}} onClick={() => navigate('/register')}>Sign Up Free</span>
                </p>
              </form>
            </div>

            <div className="col-lg-6">
              <div style={{
                width: '450px',
                height: '450px',
                borderRadius: '50%',
                overflow: 'hidden',
                margin: '0 auto 30px',
                boxShadow: '0 15px 40px rgba(0,0,0,0.15)',
                position: 'relative'
              }}>
                <img 
                  src="\images\mother-baby.jpeg" 
                  alt="Mother and Baby"
                  onError={(e) => { e.target.style.display = 'none' }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
