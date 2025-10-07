import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { useCart } from '../contexts/CartContext'

export default function Catalog(){
  const { add } = useCart() || { add: async()=>{} }
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(()=>{
    api.listProducts().then(d=>setProducts(d.products)).catch(e=>setError(e.message)).finally(()=>setLoading(false))
  },[])

  if(loading) return <p>Cargando...</p>
  if(error) return <p>Error: {error}</p>

  return (
    <div className="grid">
      {products.map(p=> (
        <div key={p.id} className="card">
          <img src={p.image_url} alt={p.name} />
          <div className="body">
            <div style={{fontWeight:700}}>{p.name}</div>
            <div style={{opacity:.8, fontSize:14}}>{p.description}</div>
            <div className="price">S/ {(p.price_cents/100).toFixed(2)}</div>
            <button className="btn" onClick={()=>add(p.id, 1)} style={{marginTop:8}}>Agregar al carrito</button>
          </div>
        </div>
      ))}
    </div>
  )
}
