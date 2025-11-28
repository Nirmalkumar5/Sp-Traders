import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
export default function Products({ addToCart }){
  const [products, setProducts] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('relevance')
  useEffect(()=> {
    fetch('/api/products').then(r=>r.json()).then(setProducts).catch(()=>{})
  },[])
  const categories = ['All', ...Array.from(new Set(products.map(p=>p.category)))]
  const filtered = products.filter(p => {
    if(category !== 'All' && p.category !== category) return false
    if(query && !(`${p.title} ${p.short}`.toLowerCase().includes(query.toLowerCase()))) return false
    return true
  }).sort((a,b) => {
    if(sort === 'price-asc') return a.price - b.price
    if(sort === 'price-desc') return b.price - a.price
    return 0
  })
  return (
    <div>
      <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
        <h2 className='text-2xl font-semibold'>Products</h2>
        <div className='flex gap-2 items-center'>
          <input aria-label='Search products' placeholder='Search products' value={query} onChange={e=>setQuery(e.target.value)} className='px-3 py-2 border rounded' />
          <select value={category} onChange={e=>setCategory(e.target.value)} className='px-3 py-2 border rounded'>
            {categories.map(c=> <option key={c}>{c}</option>)}
          </select>
          <select value={sort} onChange={e=>setSort(e.target.value)} className='px-3 py-2 border rounded'>
            <option value='relevance'>Relevance</option>
            <option value='price-asc'>Price: Low → High</option>
            <option value='price-desc'>Price: High → Low</option>
          </select>
        </div>
      </div>
      <div className='mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-4'>
        {filtered.map(p => (
          <div key={p.id} className='bg-white p-4 rounded shadow'>
            <img src={p.img||'/logo.png'} alt={p.title} className='h-32 object-contain mx-auto' />
            <h3 className='font-semibold mt-2'>{p.title}</h3>
            <div className='text-sm text-gray-500'>{p.short}</div>
            <div className='mt-2 flex justify-between items-center'>
              <div className='font-bold'>₹{p.price}</div>
              <div className='flex gap-2'>
                <Link to={`/products/${p.id}`} className='text-sm underline'>View</Link>
                <button className='px-2 py-1 bg-blue-600 text-white text-sm rounded' onClick={()=>addToCart(p)}>Add</button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length===0 && <div className='text-gray-500'>No products found.</div>}
      </div>
    </div>
  )
}
