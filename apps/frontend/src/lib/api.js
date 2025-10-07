const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'

async function request(path, options = {}){
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers||{}) },
    ...options
  })
  if(!res.ok) throw new Error((await res.json().catch(()=>({message:res.statusText}))).message)
  return res.json()
}

export const api = {
  // auth
  login: (email, password) => request('/auth/login', { method:'POST', body: JSON.stringify({ email, password }) }),
  register: (name, email, password) => request('/auth/register', { method:'POST', body: JSON.stringify({ name, email, password }) }),
  me: () => request('/auth/me'),
  updateMe: (name) => request('/auth/me', { method:'PUT', body: JSON.stringify({ name }) }),
  logout: () => request('/auth/logout', { method:'POST' }),

  // products
  listProducts: () => request('/products'),
  getProduct: (id) => request(`/products/${id}`),

  // cart
  getCart: () => request('/cart'),
  addToCart: (productId, quantity=1) => request('/cart/add', { method:'POST', body: JSON.stringify({ productId, quantity }) }),
  removeFromCart: (productId) => request('/cart/remove', { method:'POST', body: JSON.stringify({ productId }) }),

  // checkout
  createCheckout: (method) => request('/checkout/create', { method:'POST', body: JSON.stringify({ method }) }),
  confirmCheckout: (sessionId) => request('/checkout/confirm', { method:'POST', body: JSON.stringify({ sessionId }) }),
}
