import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FaShieldAlt, FaBell, FaFileAlt, FaCalendarAlt, FaCheckCircle, FaArrowRight, FaLock } from 'react-icons/fa'

const Homepage = () => {
  const navigate = useNavigate()

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header-dark">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <div className="logo" onClick={() => navigate('/')}>
              <FaShieldAlt className="logo-icon" />
              <span className="logo-text">TinyGuard</span>
            </div>
            <nav className="nav d-none d-md-flex">
              <a href="#how-it-works">How It Works</a>
              <a href="#vaccine-schedule">Vaccine Schedule</a>
              <a href="#about">About Us</a>
            </nav>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-light" onClick={() => navigate('/login')}>
                Log In
              </button>
              <button className="btn btn-teal" onClick={() => navigate('/register')}>
                Get Started - Free
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="hero-title">
                Never Miss a Milestone.<br />
                Protect Their Future.
              </h1>
              <p className="hero-description">
                Focus on enjoying parenthood, not tracking dates. We send timely, 
                automated vaccination reminders based on your child's age and 
                national health guidelines.
              </p>
              <button className="btn btn-hero mb-3" onClick={() => navigate('/register')}>
                Create My Child's Profile Now <FaArrowRight className="ms-2" />
              </button>
              <p className="text-muted small">Takes less than 2 minutes. Secure & private.</p>
              <div className="d-flex align-items-center mt-4">
                <FaCheckCircle className="text-success me-2" size={20} />
                <span className="fw-bold">Following CDC & WHO Guidelines</span>
              </div>
            </div>
            <div className="col-lg-6">
              <div style={{
                width: '450px',
                height: '450px',
                borderRadius: '50%',
                overflow: 'hidden',
                margin: '0 auto',
                boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
                border: '8px solid #ffd966'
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
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-primary mb-3">Why TinyGuard?</h2>
            <h3 className="display-5 fw-bold">Parenting is hard enough.<br />Tracking shots shouldn't be.</h3>
          </div>
          <div className="row g-4">
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaBell />
                </div>
                <h4 className="mb-3">Smart Reminders</h4>
                <p className="text-muted">
                  Get alerts via SMS, Email, or WhatsApp 2 weeks before, 1 week before, and the day due.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaFileAlt />
                </div>
                <h4 className="mb-3">Digital Records</h4>
                <p className="text-muted">
                  Access on the go to your child's complete immunization history anytime, anywhere. Perfect for school enrollment.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="feature-icon">
                  <FaCalendarAlt />
                </div>
                <h4 className="mb-3">Accurate Schedules</h4>
                <p className="text-muted">
                  Schedules are automatically updated based on official national health recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="text-primary mb-3">How It Works</h2>
            <h3 className="display-6 fw-bold">Simple Setup for Peace of Mind</h3>
          </div>
          <div className="row g-4">
            <div className="col-lg-4 text-center">
              <div className="step-number">1</div>
              <h4 className="mb-3">Register Account</h4>
              <p className="text-muted">Sign up securely as a parent or guardian.</p>
            </div>
            <div className="col-lg-4 text-center">
              <div className="step-number">2</div>
              <h4 className="mb-3">Add Child Profile</h4>
              <p className="text-muted">Enter date of birth to generate their customized schedule.</p>
            </div>
            <div className="col-lg-4 text-center">
              <div className="step-number">3</div>
              <h4 className="mb-3">Relax & Receive</h4>
              <p className="text-muted">Go back to parenting. We'll nudge you when it's time for the next visit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Security */}
      <section className="data-security">
        <div className="container">
          <h2 className="display-5 fw-bold mb-3">Your Family's Data is Sacred.</h2>
          <p className="lead mb-4">
            We use bank-level encryption to protect your child's health information.<br />
            We never sell your data to advertisers.
          </p>
          <div className="hipaa-badge">
            <FaLock size={20} />
            <span>HIPAA Compliant Standards</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="d-flex align-items-center mb-3">
                <FaShieldAlt className="footer-logo-icon me-2" />
                <span className="h4 mb-0 text-white">TinyGuard</span>
              </div>
              <p className="text-muted">Helping parents raise healthy generations</p>
            </div>
            <div className="col-lg-4 mb-4">
              <h5 className="text-white mb-3">Quick Links</h5>
              <div className="d-flex flex-column gap-2">
                <a href="#home">Home</a>
                <a href="#schedule">The Schedule</a>
                <a href="#faqs">FAQs</a>
                <a href="#support">Contact Support</a>
              </div>
            </div>
            <div className="col-lg-4 mb-4">
              <h5 className="text-white mb-3">Legal</h5>
              <div className="d-flex flex-column gap-2">
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
                <a href="#security">Data Security Promise</a>
              </div>
            </div>
          </div>
          <div className="border-top border-secondary pt-3 mt-4 text-center">
            <p className="text-muted mb-0">© 2024 TinyGuard Systems. Not a replacement for professional medical advice.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Homepage
