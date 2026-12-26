import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Gallery from './pages/Gallery'
import Product from './pages/Product'
import Member from './pages/Member'
import CartTopButtons from './components/cart/CartTopButtons'
import Cart from './components/cart/Cart'
import ProductData from './context/ProductData'
import { useCart } from './hooks/useCart'


const App = () => {

  const [showCart, setShowCart] = useState(false)
  const cart = useCart()

  const addToCart = (product) => {
    cart.add(product)
    setShowCart(true)
  }

  return (
    <div className='h-full'>
      <Navbar />
      <Cart cart={cart} showCart={showCart} setShowCart={setShowCart} />
      <Routes>
        <Route path="/" element={
          <ProductData>
            <Home addToCart={addToCart} />
          </ProductData>
        } />
        <Route path="/product" element={
          <ProductData>
            <Product addToCart={addToCart} />
          </ProductData>
        }  />
        <Route path="/blog" element={<Blog />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/member" element={<Member />} />
      </Routes>
      <CartTopButtons count={cart.count} setShowCart={setShowCart} />
      <Footer />
    </div>
  )
}

export default App
