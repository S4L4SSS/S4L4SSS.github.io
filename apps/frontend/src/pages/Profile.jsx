import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../contexts/AuthContext'

export default function Profile(){
  const { logout: authLogout } = useAuth() || { logout: async()=>{} }
  const [user, setUser] = useState(null)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(()=>{
    api.me().then(d=>{ setUser(d.user); setName(d.user.name) }).catch(()=>navigate('/login'))
  },[])

  async function save(){
    try{ await api.updateMe(name); setUser(u=>({...u, name})) } catch(e){ setError(e.message) }
  }

  async function onLogout(){ await authLogout(); navigate('/') }

  if(!user) return null

  return (
    <div>
      <h2>Mi Perfil</h2>
      <div className="form">
        <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        {error && <div style={{color:'#f87171'}}>{error}</div>}
        <button className="btn" onClick={save}>Guardar</button>
        <button className="btn" onClick={onLogout} style={{background:'#64748b'}}>Salir</button>
      </div>
    </div>
  )
}
