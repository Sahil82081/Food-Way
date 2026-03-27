import React, { useEffect, useState } from 'react'
import "../../src/style/hotelorders.css"
import { host } from '../../URL/urls';
function HotelOrders() {
    const [order, setOrder] = useState([])
    const [orderstatus, setOrderStatus] = useState({})
    const token = localStorage.getItem("hoteltoken")

    useEffect(() => {
        const fetchorders = async () => {
            try {
                await fetch(`${host}api/hotel/orders`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "applicaion/json",
                        "Authorization": token
                    }
                }).then((res) => res.json())
                    .then((res) => {
                        const temp = res.hotel
                        setOrder(temp.reverse())
                        setOrderStatus(temp.reduce((acc, ordersta) => {
                            acc[ordersta._id] = ordersta.Status;
                            return acc;
                        }, {}));
                    })
            } catch (error) {
                console.log(error)
            }
        }
        fetchorders()
    }, [])

    const handlestatus = (id, status) => {
        setOrderStatus((prev) => (
            { ...prev, [id]: status }
        ))
        const orderid = {
            orderid: id,
            status
        }
        try {
            fetch(`${host}api/hotel/orders/status`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify(orderid)
            }).then((res) => res.json())
                .then((res) => {
                })
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className='hotelorders'>
                <h1>Orders</h1>

                {order.map((orders, index) => (
                    <div className='hotelorderfield' key={index}>
                        <div>
                            <span>
                                <h2>Address  :</h2>
                                <p>{orders.ordered[0].clientaddress.fullname},{orders.ordered[0].clientaddress.address},{orders.ordered[0].clientaddress.city},{orders.ordered[0].clientaddress.state},{orders.ordered[0].clientaddress.country}near {orders.ordered[0].clientaddress.landmark} {orders.ordered[0].clientaddress.phone}</p>
                            </span>
                            <hr />
                            <table cellSpacing="10">
                                {
                                    orders.ordered[0].dish.map((dish) => (
                                        <tbody key={dish._id}>
                                            <tr>
                                                <td>{dish.quantity} * {dish.dishname}</td>
                                                <td>{dish.price * dish.quantity} Rs</td>
                                            </tr>
                                        </tbody>
                                    ))
                                }
                                <tbody>
                                    <tr>
                                        <td><b>Total Amount</b></td>
                                        <td><b>{orders.ordered[0].totalamt} Rs</b></td>
                                    </tr>
                                </tbody>
                            </table>
                            <span className='RejAccebtn'>
                                {orderstatus[orders._id] == 'Pending' ? <>
                                    <button onClick={() => handlestatus(orders._id, "Accepted")}>Accept</button>
                                    <button onClick={() => handlestatus(orders._id, "Rejected")}>Reject</button>
                                </> :
                                    <>
                                        <h2>Order Is {orderstatus[orders._id]}</h2>
                                    </>
                                }
                            </span>
                        </div>
                    </div>
                ))}
            </div >
        </>
    )
}

export default HotelOrders


