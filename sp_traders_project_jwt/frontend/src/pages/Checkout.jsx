import React, { useState } from 'react'
export default function Checkout({ cart, clearCart }){
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [phone, setPhone] = useState('')
  const place = async (e) => {
    e.preventDefault()
    if(cart.length===0) return alert('Cart empty')
    const resp = await fetch('/api/orders', { method:'POST', headers:{'content-type':'application/json'}, body: JSON.stringify({ customer:{name,email,phone}, items: cart })})
    const data = await resp.json()
    alert('Order placed: '+data.id)
    clearCart()
    // trigger CSV download (server returns CSV link in real app) - skipped in demo
  }
  return (
    <div className='bg-white p-4 rounded shadow max-w-xl'>
      <h3 className='text-xl font-semibold'>Checkout</h3>
      <form onSubmit={place} className='mt-3 space-y-2'>
        <input required placeholder='Full name' value={name} onChange={e=>setName(e.target.value)} className='w-full px-3 py-2 border rounded' />
        <input required type='email' placeholder='Email' value={email} onChange={e=>setEmail(e.target.value)} className='w-full px-3 py-2 border rounded' />
        <input required placeholder='Phone' value={phone} onChange={e=>setPhone(e.target.value)} className='w-full px-3 py-2 border rounded' />
        <div className='flex gap-2'><button className='px-4 py-2 bg-blue-600 text-white rounded' type='submit'>Place Order</button></div>
      </form>
    </div>
  )
}
