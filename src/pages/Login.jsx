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
    /* BACKGROUND COLOR YAHAN CHANGE KIYA HAI (Light Simple Background) */
    <div className="auth-page" style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div className="auth-card" style={{ backgroundColor: '#ffffff', borderRadius: '15px', padding: '40px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="auth-logo" onClick={() => navigate('/')} style={{cursor: 'pointer', marginBottom: '20px'}}>
                <FaShieldAlt className="logo-icon-auth" style={{ color: '#ff4757', fontSize: '2rem' }} />
                <span className="logo-text-auth" style={{ fontWeight: 'bold', fontSize: '1.5rem', marginLeft: '10px' }}>TinyGuard</span>
              </div>

              {/* UPDATED HEADLINE */}
              <h1 className="auth-title" style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px' }}>Access Your TinyGuard Portal</h1>
              <p className="auth-subtitle" style={{ color: '#666', marginBottom: '30px' }}>Enter your details to manage your child's safety and schedule.</p>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control auth-input"
                    style={{ padding: '12px', borderRadius: '8px' }}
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
                    style={{ padding: '12px', borderRadius: '8px' }}
                    required
                  />
                </div>

                <div className="text-end mb-3">
                  <a href="#forgot" className="text-primary text-decoration-none" style={{ fontSize: '0.9rem' }}>Forgot Password?</a>
                </div>

                {/* BUTTON COLOR (Vibrant Red-Orange) */}
                <button 
                  type="submit" 
                  className="btn w-100 mb-3" 
                  disabled={loading}
                  style={{ 
                    backgroundColor: '#ff4757', 
                    color: '#fff', 
                    fontWeight: 'bold', 
                    padding: '12px', 
                    borderRadius: '8px', 
                    border: 'none' 
                  }}
                >
                  {loading ? 'Logging in...' : 'Log In'}
                </button>

                <p className="text-center text-muted" style={{ fontSize: '0.9rem' }}>
                  Don't have an account? <span className="text-primary" style={{cursor: 'pointer', fontWeight: 'bold'}} onClick={() => navigate('/register')}>Sign Up Free</span>
                </p>
              </form>
            </div>

            <div className="col-lg-6 d-none d-lg-block">
              <div style={{
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                overflow: 'hidden',
                margin: '0 auto',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                border: '5px solid #fff'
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