import './Checkout.css'
import './CheckoutHeader.css'
// import axios from 'axios';
import { useState } from 'react'
// import dayjs from 'dayjs'



import { CheckoutHeader } from './CheckoutHeader';
// import { FormatMoney } from '../../utils/money';
// import React from 'react';
import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';
export function CheckoutPage({ Carts }) {
    
   
    


    return (
        <>
            <title>Checkout</title>
            <link rel="icon" tpe='image/png' href="/images/icons/checkout_favicon.png" />
            <CheckoutHeader Carts={Carts}/>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                        <OrderSummary Carts={Carts}/>
                        <PaymentSummary Carts={Carts}/>

                   
                </div>
            </div>
        </>
    );
}
