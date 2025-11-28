import React from 'react'
import { Link } from 'react-router-dom'
export default function Home({ addToCart }){
  return (
    <section className='grid md:grid-cols-2 gap-6 items-center'>
      <div>
        <h1 className='text-3xl font-bold'>SP Traders — Sewing Machines & Parts</h1>
        <p className='mt-3 text-gray-600'>Authorized dealer for JUKI and Brother. We manufacture stands and supply spare parts across India.</p>
        <div className='mt-4 flex gap-2'>
          <Link to='/products' className='px-4 py-2 bg-blue-600 text-white rounded'>Browse Products</Link>
        </div>
      </div>
      <div className='flex items-center justify-center'>
        <img src='/logo.png' alt='logo' className='max-h-48' />
      </div>
    </section>
  )
}
