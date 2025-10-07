import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../lib/api'
import { useAuth } from '../contexts/AuthContext'

export default function Register(){
  const { register } = useAuth() || { register: async()=>{} }
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    try{
      await register(name, email, password)
      navigate('/profile')
    }catch(e){ setError(e.message) }
  }

  return (
    <div>
      <h2>Crear cuenta</h2>
      <form className="form" onSubmit={onSubmit}>
        <input className="input" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} />
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <div style={{color:'#f87171'}}>{error}</div>}
        <button className="btn" type="submit">Registrar</button>
      </form>
    </div>
  )
}
