import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import "../src/style/ordersummary.css"
import { host } from '../URL/urls'

function OrderSummary() {
    const addeditem = JSON.parse(localStorage.getItem("ordersummary")) || {}
    const orderdish = addeditem.ordereddish
    const hotelid = localStorage.getItem("hotelofaddeddish") || {}
    const currentaddress = localStorage.getItem("address") || {}
    const token = localStorage.getItem("usertoken")

    const navigate = useNavigate()
    const [useraddress, setUserAddress] = useState({})
    const [hoteladdress, setHotelAddress] = useState({})

    const summary = {
        hotelid: hotelid,
        useraddress: currentaddress,
    }

    useEffect(() => {
        if (addeditem == {}) {
            window.location.replace('/');
            return
        }
        const fetchdata = async () => {
            await fetch(`${host}api/orderdata`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify(summary)
            })
                .then((res) => res.json())
                .then((res) => {
                    setUserAddress(res.specificaddress)
                    setHotelAddress(res.hotel)
                })
        }
        fetchdata()
    }, [token])


    const placeordered = async (ordered) => {
        try {
            await fetch(`${host}api/orderplaced`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                },
                body: JSON.stringify(ordered)
            })
                .then((res) => res.json())
                .then((res) => { console.log(res) })
            localStorage.removeItem("addeditem")
            localStorage.removeItem("addeditemquantity")
            localStorage.removeItem("address")
            localStorage.removeItem("hotelofaddeddish")
            localStorage.removeItem("ordersummary")
            window.location.replace('/');

        } catch (error) {
            console.log(error)
        }
    }
    const handlesubmission = () => {
        const date = new Date()
        const time = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        const day = `${date.getDate()}/${date.getDay() + 1}/${date.getFullYear()}`
        const ordered = {
            hotelid: hotelid,
            ordered: [{
                dish: [...orderdish],
                clientaddress: { ...useraddress },
                hoteladdress: { ...hoteladdress, },
                ordertime: {
                    time: time,
                    date: day
                },
                totalamt: addeditem.finalamt
            }]
        }
        placeordered(ordered)
    }
    return (
        <>
            <div>
                <h1>Order Summary</h1>
                <hr />
                <div className='cartitem'>
                    <table cellSpacing="35">
                        <thead>
                            <tr className='orderheading'>
                                <th>Dish</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        {orderdish.map((dish) => (
                            <tbody key={dish._id}>
                                <tr>
                                    <td>{dish.dishname} * {dish.quantity} </td>
                                    <td>{dish.price * dish.quantity} Rs</td>
                                </tr>
                            </tbody>
                        ))
                        }
                        <tbody>
                            <tr>
                                <td>Delivery Charge</td>
                                <td>49 Rs</td>
                            </tr>
                            <tr>
                                <th>Total Amout</th>
                                <th>{addeditem.finalamt} Rs</th>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className='addressheading'>
                    <h5>Address</h5>
                </div>
                <div className="address">
                    <span>
                        <h4>Full Name :</h4><p>{useraddress.fullname}</p>
                    </span>
                    <span>
                        <h4>Email :</h4> <p>{useraddress.email}</p>
                    </span>
                    <span>
                        <h4>Phone No.  :</h4><p>{useraddress.phone}</p>
                    </span>
                    <span>
                        <h4>City :</h4><p>{useraddress.city}</p> <h4>State :</h4><p>{useraddress.state}</p><h4>Country</h4><p>{useraddress.country}</p>
                    </span>
                    <span>
                        <h4>Address :</h4><p>{useraddress.address}</p>
                    </span>
                </div>


                <div className='addressheading'>
                    <h5>Hotel Address</h5>
                </div>
                <div className="address">
                    <span>
                        <h4>Full Name :</h4><p>{hoteladdress.hotelname}</p>
                    </span>
                    <span>
                        <h4>Email :</h4> <p>{hoteladdress.email}</p>
                    </span>
                    <span>
                        <h4>Phone No.  :</h4><p>{hoteladdress.contact}</p>
                    </span>
                    <span>
                        <h4>City :</h4><p>{hoteladdress.city}</p> <h4>State :</h4><p>{hoteladdress.state}</p><h4>Country</h4><p>{hoteladdress.country}</p>
                    </span>
                    <span>
                        <h4>Address :</h4><p>{hoteladdress.address}</p>
                    </span>
                </div>

                <div className="placeorder">
                    <button onClick={handlesubmission}>Place Order</button>
                </div>
            </div>
        </>
    )
}
export default OrderSummary