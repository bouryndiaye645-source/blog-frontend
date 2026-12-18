import { createContext, useContext, useEffect, useState } from 'react'
import { api, tokenStore } from '../api/client.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => Boolean(tokenStore.get()))

  function logout() {
    tokenStore.clear()
    setUser(null)
  }

  useEffect(() => {
    window.addEventListener('auth:expired', logout)
    // Au rechargement de la page, on restaure la session.
    if (tokenStore.get()) {
      api.me().then(setUser).catch(() => {}).finally(() => setLoading(false))
    }
    return () => window.removeEventListener('auth:expired', logout)
  }, [])

  function startSession({ token, user }) {
    tokenStore.set(token)
    setUser(user)
  }

  const value = {
    user,
    loading,
    logout,
    login: async (form) => startSession(await api.login(form)),
    register: async (form) => startSession(await api.register(form)),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
