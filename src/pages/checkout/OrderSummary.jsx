import dayjs from 'dayjs'
import React,{ useEffect,useState } from 'react'
import axios from 'axios'
import { FormatMoney } from '../../utils/money'
import { DeliveryOption } from './DeliveryOption'
import { CartItem } from './CartItem'
export function OrderSummary({ Carts}) {
    const [deliveryOptions, setDeliveryOptions] = useState([])
    useEffect(() => {
       const fetechDeliveryData=async()=>{
        const response=await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
        setDeliveryOptions(response.data)
       }
       fetechDeliveryData();
    }, [])
    return (
        <div className="order-summary">
            {deliveryOptions.length > 0 && Carts.map((cart) => {
                const selectedDeliveryOptions = deliveryOptions.find(
                    (deliveryOption) => cart.deliveryOptionId === deliveryOption.id
                )
                if(!selectedDeliveryOptions) return null;
                return (

                    <div key={cart.productId} className="cart-item-container">


                        <div className="delivery-date">
                            Delivery date : {dayjs(selectedDeliveryOptions.estimatedDeliveryTimeMs).format('dddd,MMMM D')}
                        </div>

                        <div className="cart-item-details-grid">
                           <CartItem cart={cart}/>


                            <div className="delivery-options">
                                <div className="delivery-options-title">
                                    Choose a delivery option:
                                </div>
                                {
                                    deliveryOptions.map((deliveryOptions) => {
                                        let shipping = 'Free Shipping';
                                        if (deliveryOptions.priceCents > 0) {
                                            shipping = ` ${FormatMoney(deliveryOptions.priceCents)} - shipping`
                                        }
                                        return (
                                            <React.Fragment key={deliveryOptions.id}>
                                              <DeliveryOption Carts={Carts} deliveryOptions={deliveryOptions} />
                                            </React.Fragment>
                                        )
                                    })
                                }

                            </div>
                        </div>
                    </div>
                )

            })}

        </div>
    )
}