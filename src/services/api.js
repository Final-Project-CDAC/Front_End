import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

// Sanitize path parameters to prevent SSRF
const sanitizeParam = (param) => {
  if (param === null || param === undefined) return ''
  return encodeURIComponent(String(param).replace(/[^a-zA-Z0-9-_]/g, ''))
}

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout')
}

// Child APIs
export const childAPI = {
  getAll: () => api.get('/parent/children'),
  getById: (id) => api.get(`/parent/children/${sanitizeParam(id)}`),
  create: (childData) => {
    if (childData && typeof childData === 'object') {
      return api.post('/parent/children', childData)
    }
    return Promise.reject(new Error('Invalid child data'))
  },
  update: (id, childData) => {
    if (childData && typeof childData === 'object') {
      return api.put(`/parent/children/${sanitizeParam(id)}`, childData)
    }
    return Promise.reject(new Error('Invalid child data'))
  },
  delete: (id) => api.delete(`/parent/children/${sanitizeParam(id)}`)
}

// Vaccination Record APIs
export const vaccinationAPI = {
  getByChild: (childId) => api.get(`/parent/vaccination-records/child/${sanitizeParam(childId)}`),
  getAllAdmin: () => api.get('/admin/vaccination-records'),
  create: (recordData) => {
    if (recordData && typeof recordData === 'object') {
      return api.post('/parent/vaccination-records', recordData)
    }
    return Promise.reject(new Error('Invalid record data'))
  },
  update: (id, recordData) => {
    if (recordData && typeof recordData === 'object') {
      return api.put(`/parent/vaccination-records/${sanitizeParam(id)}`, recordData)
    }
    return Promise.reject(new Error('Invalid record data'))
  },
  markAsGiven: (id, date) => {
    const sanitizedDate = encodeURIComponent(String(date).replace(/[^0-9-]/g, ''))
    return api.put(`/parent/vaccination-records/${sanitizeParam(id)}/mark-given?date=${sanitizedDate}`)
  },
  delete: (id) => api.delete(`/parent/vaccination-records/${sanitizeParam(id)}`)
}

// Appointment APIs
export const appointmentAPI = {
  getByChild: (childId) => api.get(`/parent/appointments/child/${sanitizeParam(childId)}`),
  getAllAdmin: () => api.get('/admin/appointments'),
  create: (appointmentData) => {
    if (appointmentData && typeof appointmentData === 'object') {
      return api.post('/parent/appointments', appointmentData)
    }
    return Promise.reject(new Error('Invalid appointment data'))
  },
  update: (id, appointmentData) => {
    if (appointmentData && typeof appointmentData === 'object') {
      return api.put(`/admin/appointments/${sanitizeParam(id)}`, appointmentData)
    }
    return Promise.reject(new Error('Invalid appointment data'))
  },
  delete: (id) => api.delete(`/admin/appointments/${sanitizeParam(id)}`)
}

// Growth Record APIs
export const growthAPI = {
  getByChild: (childId) => api.get(`/parent/growth-records/child/${sanitizeParam(childId)}`),
  create: (growthData) => {
    if (growthData && typeof growthData === 'object') {
      return api.post('/parent/growth-records', growthData)
    }
    return Promise.reject(new Error('Invalid growth data'))
  },
  delete: (id) => api.delete(`/parent/growth-records/${sanitizeParam(id)}`)
}

// Admin - Vaccine APIs
export const vaccineAPI = {
  getAll: () => api.get('/admin/vaccines'),
  getById: (id) => api.get(`/admin/vaccines/${sanitizeParam(id)}`),
  create: (vaccineData) => {
    if (vaccineData && typeof vaccineData === 'object') {
      return api.post('/admin/vaccines', vaccineData)
    }
    return Promise.reject(new Error('Invalid vaccine data'))
  },
  update: (id, vaccineData) => {
    if (vaccineData && typeof vaccineData === 'object') {
      return api.put(`/admin/vaccines/${sanitizeParam(id)}`, vaccineData)
    }
    return Promise.reject(new Error('Invalid vaccine data'))
  },
  delete: (id) => api.delete(`/admin/vaccines/${sanitizeParam(id)}`)
}

// Admin - Doctor APIs
export const doctorAPI = {
  getAll: () => api.get('/parent/doctors'),
  getAllAdmin: () => api.get('/admin/doctors'),
  getById: (id) => api.get(`/admin/doctors/${sanitizeParam(id)}`),
  create: (doctorData) => {
    if (doctorData && typeof doctorData === 'object') {
      return api.post('/admin/doctors', doctorData)
    }
    return Promise.reject(new Error('Invalid doctor data'))
  },
  update: (id, doctorData) => {
    if (doctorData && typeof doctorData === 'object') {
      return api.put(`/admin/doctors/${sanitizeParam(id)}`, doctorData)
    }
    return Promise.reject(new Error('Invalid doctor data'))
  },
  delete: (id) => api.delete(`/admin/doctors/${sanitizeParam(id)}`)
}

// Admin - User APIs
export const userAPI = {
  getAll: () => api.get('/admin/users'),
  getById: (id) => api.get(`/admin/users/${sanitizeParam(id)}`),
  update: (id, userData) => {
    if (userData && typeof userData === 'object') {
      return api.put(`/admin/users/${sanitizeParam(id)}`, userData)
    }
    return Promise.reject(new Error('Invalid user data'))
  },
  delete: (id) => api.delete(`/admin/users/${sanitizeParam(id)}`),
  getProfile: () => api.get('/parent/profile'),
  updateProfile: (userData) => {
    if (userData && typeof userData === 'object') {
      return api.put('/parent/profile', userData)
    }
    return Promise.reject(new Error('Invalid user data'))
  },
  changePassword: (passwordData) => {
    // amazonq-ignore-next-line
    if (passwordData && typeof passwordData === 'object') {
      return api.put('/parent/profile/password', passwordData)
    }
    return Promise.reject(new Error('Invalid password data'))
  }
}

// Admin - Dashboard APIs
export const adminAPI = {
  getDashboardStats: () => api.get('/admin/dashboard/stats'),
  getRecentActivities: () => api.get('/admin/activities'),
  getVaccinationCoverage: () => api.get('/admin/reports/vaccination-coverage'),
  getReportsSummary: () => api.get('/admin/reports/summary'),
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (settings) => {
    if (settings && typeof settings === 'object') {
      return api.put('/admin/settings', settings)
    }
    return Promise.reject(new Error('Invalid settings data'))
  },
  backupDatabase: () => api.post('/admin/settings/backup'),
  generateNotifications: () => api.post('/admin/notifications/generate-reminders')
}

// Notification APIs
export const notificationAPI = {
  getAll: () => api.get('/parent/notifications'),
  markAsRead: (id) => api.put(`/parent/notifications/${sanitizeParam(id)}/read`),
  delete: (id) => api.delete(`/parent/notifications/${sanitizeParam(id)}`)
}

export default api
