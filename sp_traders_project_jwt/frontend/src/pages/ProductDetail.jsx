import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
export default function ProductDetail({ addToCart }){
  const { id } = useParams()
  const [p, setP] = useState(null)
  useEffect(()=> { fetch(`/api/products/${id}`).then(r=>r.json()).then(setP).catch(()=>{}) }, [id])
  if(!p) return <div>Loading...</div>
  return (
    <div className='bg-white p-4 rounded shadow'>
      <div className='flex gap-4'>
        <img src={p.img||'/logo.png'} alt={p.title} className='h-48 object-contain' />
        <div>
          <h3 className='text-xl font-semibold'>{p.title}</h3>
          <div className='text-gray-500 mt-2'>{p.short}</div>
          <div className='mt-4 font-bold'>₹{p.price}</div>
          <div className='mt-4'>
            <button className='px-4 py-2 bg-blue-600 text-white rounded' onClick={()=>addToCart(p)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}
