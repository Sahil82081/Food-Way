import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDispatch, useSelector } from "react-redux"
import '../src/style/hoteldetail.css'
import { Addtocart, addedquantity } from '../src/feature/userReducer'
import { host } from '../URL/urls'

function Shopdetail() {

    const { id } = useParams()
    const [hotel, setHotel] = useState({ dishes: [] })
    const addeditem = useSelector((state) => state.addtocart)
    const [quantity, setQuantity] = useState((useSelector((state) => state.addeditemquantity)) || {})

    const quantitychange = (id, change) => {
        setQuantity((prev) => ({
            ...prev, [id]: (prev[id] || 1) + change
        }))
    }
    const dispatch = useDispatch()
    useEffect(() => {
        async function fetchdata() {
            try {
                await fetch(`${host}api/shop/${id}`)
                    .then((res) => (
                        res.json()
                    ))
                    .then((res) => {
                        setHotel(res.hotel)
                    })
            } catch (error) {
                console.log(error)
                res.status(500).json({
                    error: "Something went Wrong"
                })
            }
        }
        fetchdata()
    }, [id])

    const AddToCart = (demodish, quantity, hotelid) => {
        const hotelexist = localStorage.getItem("hotelofaddeddish")
        if (hotelexist != hotelid) {
            localStorage.removeItem("hotelofaddeddish")
            localStorage.removeItem("addeditem")
        }
        localStorage.setItem("hotelofaddeddish", hotelid)
        const dish = {
            ...demodish, quantity
        }
        const added = JSON.parse(localStorage.getItem("addeditem"))
        if (added) {
            const isadded = added.some((item) => item._id == dish._id)
            if (isadded) {
                alert("Already Added")
                return
            }
        }
        dispatch(Addtocart(dish))
        dispatch(addedquantity({ id: dish._id, quantity }))
    }

    return (
        <>
            <div className='hotel'>
                <span><img src="../restaurant.png" alt="" /></span>
                <div className='hoteldetail'>
                    <h1>{hotel.hotelname}</h1>
                    <p>{hotel.description}</p>
                </div>
            </div>
            <div className="menu">
                <h1>Menu</h1>
                <hr />
                <table cellSpacing="30">
                    <thead>
                        <tr>
                            <th>Itmes</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th></th>
                        </tr>
                    </thead>
                    {
                        hotel.dishes.map((dish) => (
                            <tbody key={dish._id}>
                                <tr  >
                                    <td><img className='dishimg' src="../dish.png" alt="" /></td>
                                    <td>{dish.dishname}</td>
                                    <td>{dish.price}</td>
                                    <td><span className='quantityicon'>
                                        <img src="../minus.svg" alt="" onClick={() => quantitychange(dish._id, -1)} />
                                        {quantity[dish._id] || 1}
                                        <img src="../plus.svg" alt="" onClick={() => quantitychange(dish._id, 1)} />
                                    </span>
                                    </td>
                                    <td><button
                                        className='addbtn'
                                        onClick={() => AddToCart(dish, quantity[dish._id] || 1, hotel._id)}
                                    >{addeditem.some((item) => item._id == dish._id) ? "Added" : "Add To Cart"}</button></td>
                                </tr>
                            </tbody>
                        ))
                    }
                </table>
                {hotel.dishes.length==0?<h2>No Items Added</h2>:""}

            </div >
        </>
    )
}

export default Shopdetail