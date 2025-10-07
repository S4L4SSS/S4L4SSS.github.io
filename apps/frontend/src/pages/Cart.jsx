import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { useCart } from '../contexts/CartContext'

export default function Cart(){
  const { items, loading, refresh } = useCart() || { items: [], loading: true, refresh: async()=>{} }
  const [error, setError] = useState('')
  const [method, setMethod] = useState('card')
  const [session, setSession] = useState(null)

  useEffect(()=>{
    refresh().catch(e=>setError(e.message))
  },[])

  const total = items.reduce((s, it)=> s + it.priceCents*it.quantity, 0)

  async function checkout(){
    try{
      const s = await api.createCheckout(method)
      setSession(s)
    }catch(e){ setError(e.message) }
  }

  async function confirm(){
    if(!session) return
    try{
      await api.confirmCheckout(session.sessionId)
      await refresh()
      setSession(null)
      alert('Pago confirmado!')
    }catch(e){ setError(e.message) }
  }

  if(loading) return <p>Cargando...</p>
  if(error) return <p>Error: {error}</p>

  return (
    <div>
      <h2>Carrito</h2>
      {items.length === 0 && <p>Tu carrito está vacío.</p>}
      {items.map(it=> (
        <div key={it.productId} className="card" style={{display:'flex',alignItems:'center',gap:12,padding:12}}>
          <img src={it.imageUrl} alt={it.name} style={{width:80,height:80,objectFit:'cover'}} />
          <div style={{flex:1}}>
            <div style={{fontWeight:700}}>{it.name}</div>
            <div>Cant: {it.quantity}</div>
          </div>
          <div className="price">S/ {(it.priceCents*it.quantity/100).toFixed(2)}</div>
        </div>
      ))}

      <div style={{marginTop:16,display:'flex',alignItems:'center',gap:12}}>
        <select className="input" value={method} onChange={e=>setMethod(e.target.value)}>
          <option value="card">Tarjeta</option>
          <option value="plin">Plin</option>
          <option value="yape">Yape</option>
        </select>
        <div style={{flex:1}}/>
        <div className="price">Total: S/ {(total/100).toFixed(2)}</div>
        <button className="btn" onClick={checkout}>Pagar</button>
      </div>

      {session && (
        <div className="card" style={{padding:16, marginTop:16}}>
          <div>Sesión de pago creada para {session.method.toUpperCase()} por S/ {(session.amountCents/100).toFixed(2)}</div>
          <div>ID: {session.sessionId}</div>
          <button className="btn" onClick={confirm} style={{marginTop:12}}>Confirmar pago</button>
        </div>
      )}

    </div>
  )
}
