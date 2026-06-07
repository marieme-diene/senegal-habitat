import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('senegalhabitat_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.clear()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const authService = {
  login:    (data) => api.post('/login', data),
  register: (data) => api.post('/register', data),
  logout:   ()     => api.post('/logout'),
  me:       ()     => api.get('/me'),
}

export const biensService = {
  getAll:   (params) => api.get('/biens', { params }),
  getById:  (id)     => api.get(`/biens/${id}`),
  create:   (data)   => api.post('/biens', data),
  update:   (id, d)  => api.put(`/biens/${id}`, d),
  delete:   (id)     => api.delete(`/biens/${id}`),
}

export const favorisService = {
  getAll:  ()   => api.get('/favoris'),
  add:     (id) => api.post(`/favoris/${id}`),
  remove:  (id) => api.delete(`/favoris/${id}`),
}

export const messagesService = {
  getAll:  ()     => api.get('/messages'),
  send:    (data) => api.post('/messages', data),
  reply:   (id, data) => api.post(`/messages/${id}/reply`, data),
}

export const visitesService = {
  getAll:   ()     => api.get('/visites'),
  request:  (data) => api.post('/visites', data),
  update:   (id, data) => api.put(`/visites/${id}`, data),
}

export const adminService = {
  stats:        ()       => api.get('/admin/stats'),
  getUsers:     (params) => api.get('/admin/users', { params }),
  updateUser:   (id, d)  => api.put(`/admin/users/${id}`, d),
  deleteUser:   (id)     => api.delete(`/admin/users/${id}`),
  validerBien:  (id)     => api.patch(`/admin/biens/${id}/valider`),
  refuserBien:  (id)     => api.patch(`/admin/biens/${id}/refuser`),
}

export default api
