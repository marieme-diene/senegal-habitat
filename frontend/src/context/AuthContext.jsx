import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('senegalhabitat_user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (userData, token) => {
    localStorage.setItem('senegalhabitat_user', JSON.stringify(userData))
    localStorage.setItem('senegalhabitat_token', token)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('senegalhabitat_user')
    localStorage.removeItem('senegalhabitat_token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuth: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
