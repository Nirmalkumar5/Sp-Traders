import React from 'react'
import { Link } from 'react-router-dom'
export default function Cart({ cart, updateQty, removeFromCart }){
  const total = cart.reduce((s,i)=> s + i.price * i.qty, 0)
  return (
    <div>
      <h2 className='text-2xl font-semibold'>Cart</h2>
      <div className='mt-4 space-y-3'>
        {cart.length===0 ? <div className='text-gray-500'>Cart empty</div> : cart.map(i=>(
          <div key={i.id} className='flex items-center justify-between bg-white p-3 rounded shadow'>
            <div>
              <div className='font-medium'>{i.title}</div>
              <div className='text-sm text-gray-500'>₹{i.price} × {i.qty}</div>
            </div>
            <div className='flex items-center gap-2'>
              <input type='number' value={i.qty} min={1} onChange={()=>{}} className='w-16 px-2 py-1 border rounded' />
              <button className='px-3 py-1 border rounded'>Remove</button>
            </div>
          </div>
        ))}
        <div className='text-right font-bold'>Total: ₹{total}</div>
        <div className='text-right'><Link to='/checkout' className='px-4 py-2 bg-green-600 text-white rounded'>Checkout</Link></div>
      </div>
    </div>
  )
}
