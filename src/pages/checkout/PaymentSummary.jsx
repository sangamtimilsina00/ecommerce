import {useState,useEffect} from 'react'
import axios from 'axios'
import { FormatMoney } from '../../utils/money'
export function PaymentSummary({ Carts }) {
 const [paymentSummary,setpaymentSummary]=useState([null])
    useEffect(() => {
        axios.get('/api/payment-summary').then((response) => {
            console.log(response.data)
            setpaymentSummary(response.data)
        })
    }, [])
    return (
        <div className="payment-summary">
            <div className="payment-summary-title">
                Payment Summary
            </div>
            {
                paymentSummary && (
                    <>
                        <div className="payment-summary-row">
                            <div>Total Items :</div>
                            <div className="payment-summary-money">{paymentSummary.totalItems}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Shipping &amp; handling:</div>
                            <div className="payment-summary-money">{FormatMoney(paymentSummary.shippingCostCents)}</div>
                        </div>

                        <div className="payment-summary-row subtotal-row">
                            <div>Total before tax:</div>
                            <div className="payment-summary-money">{FormatMoney(paymentSummary.totalCostBeforeTaxCents)}</div>
                        </div>

                        <div className="payment-summary-row">
                            <div>Estimated tax (10%):</div>
                            <div className="payment-summary-money">{FormatMoney(paymentSummary.taxCents)}</div>
                        </div>

                        <div className="payment-summary-row total-row">
                            <div>Order total:</div>
                            <div className="payment-summary-money">{FormatMoney(paymentSummary.totalCostCents)}</div>
                        </div>

                        <button className="place-order-button button-primary">
                            Place your order
                        </button>
                    </>
                )
            }


        </div>
    )
}