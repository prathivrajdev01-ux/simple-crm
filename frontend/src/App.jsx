import { useState } from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom"
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import Customer from './pages/customer'
import Add_customer from './pages/Add_customer'
import CustomerDetails from './pages/CustomerDetails'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/customer" element={<Customer/>} />
      <Route path="/add_customer" element={<Add_customer/>}/>
      <Route path="/customer/:id" element={<CustomerDetails/>}/>
      
    </Routes>
  )
}

export default App
