import { Routes, Route, Link, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Home from './Home'
import Catalog from './Catalog'
import Login from './Login'
import Register from './Register'
import Profile from './Profile'
import Cart from './Cart'

export default function App(){
  const { user, logout } = useAuth() || { user: null, logout: async ()=>{} }
  return (
    <>
      <nav className="nav">
        <div className="logo"><Link to="/">🐾 PetStore</Link></div>
        <div style={{display:'flex',gap:12}}>
          <Link to="/catalog">Catálogo</Link>
          <Link to="/cart">Carrito</Link>
          {user ? (
            <>
              <Link to="/profile">Hola, {user.name.split(' ')[0]}</Link>
              <button className="btn" onClick={logout} style={{background:'#64748b'}}>Salir</button>
            </>
          ) : (
            <Link to="/login">Ingresar</Link>
          )}
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/catalog" element={<Catalog/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/profile" element={<Profile/>} />
          <Route path="/cart" element={<Cart/>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <footer className="footer">© {new Date().getFullYear()} PetStore</footer>
    </>
  )
}
