import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../services/api';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: '', email: '', phone: '', photo: '', role: '' });
  
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUser(currentUser);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUser({ ...user, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (user.phone && user.phone.length !== 10) {
        toast.error("Phone number must be 10 digits.");
        return;
    }

    try {
        // 1. Send Update to Backend
        // Note: We use the email from the state as the ID
        await api.put(`/users/${user.email}`, user);

        // 2. Update Local Session with new data
        localStorage.setItem("currentUser", JSON.stringify(user));

        toast.success("Profile Updated Successfully!");
        
        // Reload to reflect changes in Navbar (e.g. name change)
        setTimeout(() => window.location.reload(), 1000); 

    } catch (error) {
        console.error(error);
        toast.error("Failed to update profile.");
    }
  };

  return (
    <div className="container-fluid py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="premium-card p-5 shadow-lg border-0">
            <h3 className="fw-bold mb-4" style={{ color: 'var(--primary-plum)' }}>Edit Profile</h3>
            
            <form onSubmit={handleSave}>
              <div className="text-center mb-4">
                <div 
                  className="rounded-circle d-inline-block shadow-sm mb-3" 
                  style={{ 
                    width: '120px', height: '120px', 
                    backgroundImage: `url(${user.photo || 'https://via.placeholder.com/150'})`,
                    backgroundSize: 'cover', backgroundPosition: 'center',
                    border: '4px solid var(--primary-plum)'
                  }}
                ></div>
                <div>
                  <label className="btn btn-sm btn-outline-primary rounded-pill px-3" style={{ cursor: 'pointer' }}>
                    📸 Upload New Photo
                    <input type="file" accept="image/*" hidden onChange={handlePhotoUpload} />
                  </label>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold small text-muted">Full Name</label>
                  <input type="text" name="name" className="form-control rounded-4 bg-light border-0" value={user.name} onChange={handleChange} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small text-muted">Email ID</label>
                  <input type="email" name="email" className="form-control rounded-4 bg-light border-0" value={user.email} disabled />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small text-muted">Phone Number</label>
                  <input type="text" name="phone" className="form-control rounded-4 bg-light border-0" value={user.phone || ''} maxLength="10" onChange={handleChange} />
                </div>
              </div>

              <div className="d-flex justify-content-end gap-3 mt-5">
                 <button type="button" className="btn btn-link text-decoration-none text-muted fw-bold" onClick={() => navigate(-1)}>Cancel</button>
                 <button type="submit" className="btn btn-lg text-white rounded-pill shadow-sm px-5 fw-bold border-0" 
                   style={{ background: 'linear-gradient(90deg, #8e2157, #d63384)' }}>
                   Save Changes
                 </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;