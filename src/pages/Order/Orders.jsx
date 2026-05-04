import axios from 'axios';
import { OrderGrid } from './OrderGrid';
import { useState, useEffect, Fragment } from 'react';
import { Header } from '../../components/Header'
import './orders.css'
// import dayjs from 'dayjs'
// import { FormatMoney } from '../../utils/money';
function Orders({ Carts }) {
    const [orders, setorders] = useState([])
    useEffect(()=>{

        const FetchOrder = async () => {
            try {
                const response = await axios.get('/api/orders?expand=products')
                setorders(response.data)
            } catch (err) {
                console.error('Failed to fetch orders:', err)
            }
        }
        FetchOrder();
    },[])
    // console.log(orders)
    return (

        <>
            <title>Orders</title>
            <link rel="icon" tpe='image/png' href="/images/icons/oder_favicon.png" />
            <Header Carts={Carts} />
            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <OrderGrid orders={orders}/>
             
            </div>
        </>

    );
}
export default Orders;