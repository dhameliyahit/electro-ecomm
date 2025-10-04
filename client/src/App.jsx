import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import HomePage from './components/pages/HomePage'
import Products from './components/pages/Products'
import Deals from './components/pages/Deals'
import About from './components/pages/About'
import Contact from './components/pages/Contact'
import Profile from './components/Profile'
import Login from './components/Login'
import Dashboard from './components/admin/Dashboard'
import Users from './components/admin/Users'
import AdminProducts from './components/admin/AdminProducts'
import Category from './components/admin/Category'
import Orders from './components/admin/Orders'
import Cart from './components/Cart'
import MyOrder from './components/pages/MyOrder'

const App = () => {
  return (
    <>
      <Toaster />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/products' element={<Products />} />
        <Route path='/deals' element={<Deals />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/profile' element={<Profile />} />
        <Route path='/myorder' element={<MyOrder />} />
        <Route path='/login' element={<Login />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/category" element={<Category />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  )
}

export default App