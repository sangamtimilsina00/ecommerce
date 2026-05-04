import './HomePage.css'
// import { products } from "../data/products"
import { useState,useEffect } from 'react'
import { Header } from '../../components/Header'
import axios from 'axios'

import { ProductsGrid } from './ProductsGrid'

export function HomePage({Carts}) {
    const[products,setproducts]=useState([]);
    useEffect(()=>{

        axios.get('/api/products').then((response) => {
    
            setproducts(response.data)
            
            
            
            
    
        })
    },[])
 

return (
    <>
        <link rel="icon" tpe='image/png' href="/images/icons/homepage_favicon.png" />
        <title>Ecommerce</title>
        <Header Carts={Carts}/>

        <div className="home-page">
            <ProductsGrid products={products} />
         
        </div>

    </>
)

}