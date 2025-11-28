import React from 'react'
export default function Footer(){
  return (
    <footer className='bg-white border-t mt-12'>
      <div className='container px-4 py-8 text-sm text-gray-600 flex flex-col md:flex-row justify-between'>
        <div>© SP Traders {new Date().getFullYear()}</div>
        <div className='mt-2 md:mt-0'>Address: 123 Industrial Estate, Chennai — Phone: +91 98765 43210</div>
      </div>
    </footer>
  )
}
