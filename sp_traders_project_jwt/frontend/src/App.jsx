import React, { useEffect, useState } from 'react'
import { Link, Routes, Route, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Products from './pages/Products'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Admin from './pages/Admin'
import ProductDetail from './pages/ProductDetail'

export default function App(){
  const [cart, setCart] = useState([])
  const addToCart = (p, qty=1) => {
    setCart(c => {
      const ex = c.find(i=>i.id===p.id)
      if(ex) return c.map(i=> i.id===p.id ? {...i, qty: i.qty + qty} : i)
      return [...c, {...p, qty}]
    })
  }
  const removeFromCart = (id) => setCart(c => c.filter(i=>i.id!==id))
  const updateQty = (id, qty) => setCart(c => c.map(i=> i.id===id ? {...i, qty} : i))
  return (
    <div className='min-h-screen flex flex-col'>
      <Header cartCount={cart.length} />
      <main className='flex-1 container mx-auto px-4 py-8'>
        <Routes>
          <Route path='/' element={<Home addToCart={addToCart} />} />
          <Route path='/products' element={<Products addToCart={addToCart} />} />
          <Route path='/products/:id' element={<ProductDetail addToCart={addToCart} />} />
          <Route path='/cart' element={<Cart cart={cart} updateQty={updateQty} removeFromCart={removeFromCart} />} />
          <Route path='/checkout' element={<Checkout cart={cart} clearCart={()=>setCart([])} />} />
          <Route path='/admin/*' element={<Admin />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
