import { useState, useEffect } from 'react'
import { Header } from '../components/Header'
import './tracking.css'
import { useParams } from 'react-router-dom'
import dayjs from 'dayjs'
import axios from 'axios'


export function Tracking({ Carts }) {
    const params = useParams();
    const { orderId, productId } = params
    console.log(orderId, productId)
    const [orders, setorders] = useState(null)
    useEffect(() => {
        const FetchOrder = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`)
            setorders(response.data)
        }
        FetchOrder();
    }, [orderId])
    if (!orders) return null
    const orderProduct = orders.products.find(
        (product) => product.product.id === productId
    )
    const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - orders.orderTimeMs

    const timePassedMs = dayjs().valueOf() - orders.orderTimeMs
    let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100
    if (deliveryPercent > 100) {
        deliveryPercent = 100
    }

    console.log(deliveryPercent)
    const progressLabel = deliveryPercent < 50 ? 'Preparing' : deliveryPercent < 100 ? 'Shipped' : 'Delivered'
    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent >= 100;
    return (
        <>

            <title>Tracking</title>
            <link rel="icon" type='image/png' href="src/assets/images/tracking_favicon.png" />
            <Header Carts={Carts} />
            <div className="tracking-page">
                <div className="order-tracking">
                    <a className="back-to-orders-link link-primary" href="/orders">
                        View all orders
                    </a>

                    <div className="delivery-date">
                        {deliveryPercent >= 100 ? 'Delivery on :' : "Arrived on: "}
                        {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd,MMMM D')}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        {orderProduct.quantity}
                    </div>

                    <img className="product-image" src={`/${orderProduct.product.image}`} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing ? 'current-status' : ''}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped ? 'current-status' : ''}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered ? 'current-status' : ''}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div
                            className="progress-bar"
                            style={{ width: `${deliveryPercent}%` }}
                        ></div>
                    </div>
                </div>
            </div>
        </>
    );
}