import { HomePage } from './pages/home/HomePage'
import {CheckoutPage} from './pages/checkout/CheckoutPage'
import './App.css'
import { Routes, Route } from "react-router-dom"
import Orders from './pages/Order/Orders'
import { Tracking } from './pages/Tracking'
import { NotFoundPage } from './pages/NotFoundPage'
import axios from 'axios'
import { useEffect,useState } from 'react'

function App() {
  const [Carts,setCarts]=useState([])
  useEffect(()=>{
       axios.get('/api/cart-items/?expand=product').then((response)=>{
        
        setCarts(response.data)

    }) 
  },[])
  return (
    <Routes>
      <Route index element={<HomePage Carts={Carts}/>} />
      <Route path='/checkout' element={<CheckoutPage  Carts={Carts}/>} />
      <Route path='/orders' element={<Orders Carts={Carts}/>  } />
      <Route path='/tracking/:orderId/:productId' element={<Tracking Carts={Carts}/>} />
      <Route path='*' element={<NotFoundPage Carts={Carts}/>}/>
    </Routes>
  )
}

export default App