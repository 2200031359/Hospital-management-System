import api from '../hooks/useApi'

export const Auth = {
  login: (data) => api.post('/auth/login', data).then(r=>r.data),
  register: (data) => api.post('/auth/register', data).then(r=>r.data),
}

export const Patients = {
  list: (q) => api.get('/patients', { params: q }).then(r=>r.data),
  create: (data) => api.post('/patients', data).then(r=>r.data)
}

export const Appointments = {
  list: (q) => api.get('/appointments', { params: q }).then(r=>r.data),
  create: (data) => api.post('/appointments', data).then(r=>r.data)
}

export const Doctors = {
  list: () => api.get('/doctors').then(r=>r.data),
  create: (data) => api.post('/doctors', data).then(r=>r.data),
}
