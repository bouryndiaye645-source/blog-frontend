const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '')
const TOKEN_KEY = 'blog_token'

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

async function request(path, { method = 'GET', body } = {}) {
  const headers = {}
  if (body) headers['Content-Type'] = 'application/json'
  const token = tokenStore.get()
  if (token) headers.Authorization = `Bearer ${token}`

  let response
  try {
    response = await fetch(`${API_URL}${path}`, { method, headers, body: body && JSON.stringify(body) })
  } catch {
    throw new Error('Impossible de joindre le serveur.')
  }

  if (response.status === 204) return null
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    // Jeton expiré : on prévient le contexte d'authentification.
    if (response.status === 401 && token) window.dispatchEvent(new Event('auth:expired'))
    const error = new Error(data?.error || 'Une erreur est survenue.')
    error.status = response.status
    throw error
  }
  return data
}

export const api = {
  register: (body) => request('/auth/register', { method: 'POST', body }),
  login: (body) => request('/auth/login', { method: 'POST', body }),
  me: () => request('/auth/me'),

  getArticles: (scope = 'all') => request(`/articles?scope=${scope}`),
  getArticle: (id) => request(`/articles/${id}`),
  createArticle: (body) => request('/articles', { method: 'POST', body }),
  updateArticle: (id, body) => request(`/articles/${id}`, { method: 'PUT', body }),
  deleteArticle: (id) => request(`/articles/${id}`, { method: 'DELETE' }),

  searchUsers: (username) => request(`/users/search?username=${encodeURIComponent(username)}`),
  getFriends: () => request('/friends'),
  addFriend: (id) => request(`/friends/${id}`, { method: 'POST' }),
  removeFriend: (id) => request(`/friends/${id}`, { method: 'DELETE' }),

  getComments: (articleId) => request(`/articles/${articleId}/comments`),
  addComment: (articleId, content) => request(`/articles/${articleId}/comments`, { method: 'POST', body: { content } }),
  deleteComment: (id) => request(`/comments/${id}`, { method: 'DELETE' }),
}
