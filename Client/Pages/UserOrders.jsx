import React, { useEffect, useState } from 'react'
import Pending from "./ordertabs/Pending"
import "../src/style/order.css"
import { host } from '../URL/urls'

function UserOrders() {
    const token = localStorage.getItem("usertoken")
    const [orders, setOrders] = useState([])

    useEffect(() => {
        const fetchorder = async () => {
            try {
                await fetch(`${host}api/orders`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": token
                    }
                })
                    .then((res) => res.json())
                    .then((res) => {
                        setOrders(res.orderd.reverse())
                    })
            } catch (error) {
                console.log(error)
            }
        }
        fetchorder()
    }, [])

    return (
        <>
            <h1>Orders</h1>
            <hr className='orderline' />
            {orders.length == 0 ?
                <h1 className='emptyheading'>Empty</h1>
                :
                orders.map((order,index) => (
                    < Pending order={order} key={index} />
                ))
            }
        </>
    )
}


export default UserOrders