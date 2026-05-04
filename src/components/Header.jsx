import './Header.css'
import logo from '../assets/images/logo1.png'
import { Link, NavLink } from 'react-router-dom'
export function Header({Carts=[]}) {
    let totalQuantity=0;
    Carts.forEach(element => {
        totalQuantity+=element.quantity
        
    });
    // console.log(totalQuantity)
    return (
        <div className="header">
            <div className="left-section">
                <NavLink to="/" className="header-link">
                    <img className="logo"
                        src={logo} />
                    <img className="mobile-logo"
                        src="src/assets/images/logo1.png" />
                </NavLink>
            </div>

            <div className="middle-section">
                <input className="search-bar" type="text" placeholder="Search" />

                <button className="search-button">
                    <img className="search-icon" src="src/assets/images/search-icon.png" />
                </button>
            </div>

            <div className="right-section">
                <NavLink
                    to="/orders"
                    className={({ isActive }) =>
                        isActive ? "orders-link header-link active" : "orders-link header-link"
                    }
                >
                    <span className="orders-text">Orders</span>
                </NavLink>

                <NavLink
                    to="/checkout"
                    className={({ isActive }) =>
                        isActive ? "cart-link header-link active" : "cart-link header-link"
                    }
                >
                    <img className="cart-icon" src="src/assets/images/cart-icon.png" />
                    <div className="cart-quantity">{totalQuantity}</div>
                    <div className="cart-text">Cart</div>
                </NavLink>
            </div>
        </div>
    )
}
