// import { FormatMoney } from "../../utils/money";
// import dayjs from "dayjs";
// import { Fragment } from "react";
import { OrderHeader } from "./OrderHeader";
import { OrderDetailGrid } from "./OrderDetailGrid";
export function OrderGrid({orders}){
    console.log(orders)
    return(
        <div className="order-grid">
                            {
                                orders.map((order) => {
                                    
                                    return (
        
                                        <div key={order.id} className="order-container">
        
                                           <OrderHeader order={order} />
        
                                           <OrderDetailGrid order={order}/>
                                        </div>
                                    )
                                })
                            }
        
        
                        </div>
    )
}