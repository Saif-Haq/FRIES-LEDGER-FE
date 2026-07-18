const API_BASE = import.meta.env.VITE_API_URL || ''

async function request(path, options = {}) {
  const headers = { ...options.headers }

  if (options.json) {
    headers['Content-Type'] = 'application/json'
  }

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
    body: options.json ? JSON.stringify(options.json) : options.body,
  })

  const text = await res.text()
  let data = null

  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = { message: text || 'Unexpected response' }
  }

  if (!res.ok) {
    const err = new Error(data?.message || 'Request failed')
    err.status = res.status
    err.data = data
    throw err
  }

  return data
}

export const api = {
  register: (body) => request('/api/auth/register', { method: 'POST', json: body }),
  login: (body) => request('/api/auth/login', { method: 'POST', json: body }),
  timeline: (page = 1, limit = 12) =>
    request(`/api/timeline?page=${page}&limit=${limit}`),
  mine: (token) => request('/api/fries/mine', { token }),
  getOne: (id) => request(`/api/fries/${id}`),
  create: (formData, token) =>
    request('/api/fries', { method: 'POST', body: formData, token }),
  update: (id, formData, token) =>
    request(`/api/fries/${id}`, { method: 'PUT', body: formData, token }),
  remove: (id, token) =>
    request(`/api/fries/${id}`, { method: 'DELETE', token }),
}

export function mediaUrl(path) {
  if (!path) return ''
  if (path.startsWith('http')) return path
  return `${API_BASE}${path}`
}
