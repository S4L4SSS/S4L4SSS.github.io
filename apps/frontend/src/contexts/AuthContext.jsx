import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    api.me().then(d=>setUser(d.user)).catch(()=>setUser(null)).finally(()=>setLoading(false))
  },[])

  const value = {
    user,
    loading,
    login: async (email, password) => { await api.login(email, password); const d = await api.me(); setUser(d.user) },
    register: async (name, email, password) => { await api.register(name, email, password); const d = await api.me(); setUser(d.user) },
    logout: async () => { await api.logout(); setUser(null) },
    refresh: async () => { const d = await api.me(); setUser(d.user) }
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(){
  return useContext(AuthContext)
}
