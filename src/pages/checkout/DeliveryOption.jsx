import { FormatMoney } from "../../utils/money"
import dayjs from "dayjs"
export function DeliveryOption({Carts,deliveryOptions}) {
    return (
        <div className="delivery-option">
            <input type="radio"
                checked={
                    Carts.deliveryOptionId === deliveryOptions.id
                }
                readOnly

                className="delivery-option-input"
                name={`delivery-option-${Carts.productId}`} />
            <div>
                <div className="delivery-option-date">
                    {dayjs(deliveryOptions.estimatedDeliveryTimeMs).format('dddd, MMMM D')
                    }
                </div>
                <div className="delivery-option-price">
                    {deliveryOptions.shippingCostCents}
                </div>
            </div>
        </div>
    )
}