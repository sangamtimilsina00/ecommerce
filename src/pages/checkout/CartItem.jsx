import { FormatMoney } from "../../utils/money";

export function CartItem({ cart }) {
    return (
        <>
            <img
                className="product-image"
                src={cart.product.image}
                alt={cart.product.name}
            />

            <div className="cart-item-details">
                <div className="product-name">
                    {cart.product.name}
                </div>
                <div className="product-price">
                    {FormatMoney(cart.product.priceCents)}
                </div>
                <div className="product-quantity">
                    <span>
                        Quantity: <span className="quantity-label">{cart.product.quantity}</span>
                    </span>
                    <span className="update-quantity-link link-primary">Update</span>
                    <span className="delete-quantity-link link-primary">Delete</span>
                </div>
            </div>
        </>
    );
}