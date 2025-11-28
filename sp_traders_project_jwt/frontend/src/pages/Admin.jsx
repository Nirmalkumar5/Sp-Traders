import React, { useEffect, useState } from 'react'
export default function Admin(){
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(localStorage.getItem('sp_admin_token')||'')
  useEffect(()=>{ fetch('/api/orders').then(r=>r.json()).then(setOrders) },[])
  useEffect(()=>{ fetch('/api/products').then(r=>r.json()).then(setProducts) },[])
  const login = async () => {
    const res = await fetch('/api/admin/login', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ username, password })})
    if(res.status === 200){
      const data = await res.json()
      setToken(data.token)
      localStorage.setItem('sp_admin_token', data.token)
      alert('Logged in as admin')
    } else {
      const err = await res.json().catch(()=>({ error: 'Login failed' }))
      alert('Login failed: '+(err.error || res.status))
    }
  }
  const logout = () => { setToken(''); localStorage.removeItem('sp_admin_token'); }
  const exportCSV = async () => {
    if(!token) return alert('Login first')
    const res = await fetch('/api/orders/export.csv', { headers: { Authorization: `Bearer ${token}` }})
    if(res.status === 200){
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'sp_traders_orders.csv'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } else {
      alert('Export failed: ' + res.status)
    }
  }
  return (
    <div className='grid md:grid-cols-2 gap-4'>
      <div className='bg-white p-3 rounded shadow'>
        <h4 className='font-semibold'>Orders</h4>
        <div className='mt-2 space-y-2'>{orders.map(o=>(
          <div key={o.id} className='border p-2 rounded'>
            <div className='font-medium'>{o.id}</div>
            <div className='text-sm text-gray-500'>{new Date(o.date).toLocaleString()} — ₹{o.total}</div>
          </div>
        ))}</div>
        <div className='mt-2'>
          {!token ? (
            <div className='flex gap-2'>
              <input placeholder='Username' value={username} onChange={e=>setUsername(e.target.value)} className='px-2 py-1 border rounded' />
              <input placeholder='Password' type='password' value={password} onChange={e=>setPassword(e.target.value)} className='px-2 py-1 border rounded' />
              <button onClick={login} className='px-3 py-1 border rounded'>Login</button>
            </div>
          ) : (
            <div className='flex items-center gap-2'>
              <div className='text-sm text-green-600'>Authenticated</div>
              <button onClick={logout} className='px-3 py-1 border rounded'>Logout</button>
            </div>
          )}
          <div className='mt-2'><button onClick={exportCSV} className='px-3 py-1 border rounded'>Export CSV</button></div>
        </div>
      </div>
      <div className='bg-white p-3 rounded shadow'>
        <h4 className='font-semibold'>Products</h4>
        <div className='mt-2 space-y-2'>{products.map(p=>(
          <div key={p.id} className='border p-2 rounded flex justify-between items-center'>
            <div>{p.title}</div>
            <div>₹{p.price}</div>
          </div>
        ))}</div>
      </div>
    </div>
)
}
