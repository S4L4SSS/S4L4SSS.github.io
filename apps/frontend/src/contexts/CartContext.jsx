import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../lib/api'

const CartContext = createContext(null)

export function CartProvider({ children }){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{ api.getCart().then(d=>setItems(d.items)).catch(()=>{}).finally(()=>setLoading(false)) },[])

  const totalCents = useMemo(()=> items.reduce((s,i)=> s + i.priceCents*i.quantity, 0), [items])

  const value = {
    items, loading, totalCents,
    add: async (productId, quantity=1) => { await api.addToCart(productId, quantity); const d = await api.getCart(); setItems(d.items) },
    remove: async (productId) => { await api.removeFromCart(productId); const d = await api.getCart(); setItems(d.items) },
    refresh: async () => { const d = await api.getCart(); setItems(d.items) }
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(){ return useContext(CartContext) }
