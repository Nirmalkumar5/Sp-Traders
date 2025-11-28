import React from 'react'
import { Link } from 'react-router-dom'
export default function Header({ cartCount=0 }){
  return (
    <header className='bg-white shadow'>
      <div className='container px-4 py-4 flex items-center justify-between'>
        <Link to='/' className='flex items-center gap-3'>
          <img src='/logo.png' alt='SP Traders' className='h-12' />
          <div>
            <div className='font-bold text-lg'>SP Traders</div>
            <div className='text-sm text-gray-500'>Sewing Machines & Parts</div>
          </div>
        </Link>
        <nav className='flex items-center gap-4'>
          <Link to='/products' className='text-sm'>Products</Link>
          <Link to='/cart' className='text-sm'>Cart ({cartCount})</Link>
          <Link to='/admin' className='text-sm'>Admin</Link>
        </nav>
      </div>
    </header>
  )
}
