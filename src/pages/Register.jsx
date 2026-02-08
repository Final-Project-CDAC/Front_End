import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaShieldAlt } from 'react-icons/fa'
import { authAPI } from '../services/api'
import { toast } from 'react-toastify'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'parent'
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
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!')
      return
    }
    
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long')
      return
    }
    
    setLoading(true)
    
    try {
      const response = await authAPI.register({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role
      })
      
      const { role, email, fullName } = response.data
      
      sessionStorage.setItem('userRole', role)
      sessionStorage.setItem('userEmail', email)
      sessionStorage.setItem('userName', fullName)
      
      toast.success('Registration successful!')
      
      try {
        if (role === 'ADMIN') {
          navigate('/admin/dashboard')
        } else {
          navigate('/parent/dashboard')
        }
      } catch (navError) {
        console.error('Navigation error:', navError)
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed. Please try again.')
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

              <h1 className="auth-title">Create Your TinyGuard Account</h1>
              <p className="auth-subtitle">Sign up to start tracking your child's vaccinations.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="form-control auth-input"
                    required
                  />
                </div>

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
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="form-select auth-input"
                    required
                  >
                    <option value="parent">Parent</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>

                <div className="row g-2 mb-3">
                  <div className="col-md-6">
                    <input
                      type="password"
                      name="password"
                      placeholder="Create Password (min 6 characters)"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-control auth-input"
                      minLength="6"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="form-control auth-input"
                      minLength="6"
                      required
                    />
                  </div>
                </div>

                <button type="submit" className="btn btn-yellow w-100 btn-auth mb-3" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>

                <p className="text-center text-muted">
                  Already have an account? <span className="text-primary" style={{cursor: 'pointer'}} onClick={() => navigate('/login')}>Log In</span>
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
                  src="\images\mother-baby1.webp" 
                  alt="Happy Family" 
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

export default Register
