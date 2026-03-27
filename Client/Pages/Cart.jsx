import React, { useEffect, useState } from 'react'
import "../src/style/cart.css"
import { useDispatch, useSelector } from 'react-redux'
import { RemoveFromCart } from '../src/feature/userReducer'
import { useNavigate } from 'react-router-dom'
import { host } from '../URL/urls'

function Cart() {
    const [totalamt, setTotalamt] = useState(0)
    const [finalamt, setFinalamt] = useState(0)
    const token = localStorage.getItem('usertoken') || ""
    const navigate = useNavigate()
    const cartitem = useSelector((state) => state.addtocart)

    useEffect(() => {
        setTotalamt(0)
        cartitem.map((dish) => {
            setTotalamt((prev) => prev + (dish.price * dish.quantity))
        })
        if (cartitem.length == 0) {
            localStorage.removeItem("hotelofaddeddish")
        }
        setFinalamt(totalamt + 45)
    }, [cartitem])

    useEffect(() => {
        setFinalamt(totalamt + 45)
    }, [totalamt])



    const [quantity, setQuantity] = useState((useSelector((state) => state.addeditemquantity)) || {})
    const dispatch = useDispatch()


    const RemoveAddedItem = (id) => {
        const added = JSON.parse(localStorage.getItem('addeditem'))
        const updated = added.filter((item) =>
            id != item._id
        )
        localStorage.setItem("addeditem", JSON.stringify(updated))
        dispatch(RemoveFromCart(updated))
    }

    const quantitychange = (id, change) => {
        const prevdish = JSON.parse(localStorage.getItem("addeditem"))
        const updateddish = prevdish.map((dish) => {
            if (dish._id == id) {
                return { ...dish, quantity: (dish.quantity + change) }
            }
        }
        )
        localStorage.setItem("addeditem", JSON.stringify(updateddish))
    }

    const placeorder = async () => {
        const addeddish = JSON.parse(localStorage.getItem("addeditem"))
        const hotel = localStorage.getItem("hotelofaddeddish")
        const OrderSummary = {
            ordereddish: [...addeddish],
            hotel,
            finalamt
        }

        try {
            await fetch(`${host}api/placeorder`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": token
                }
            }).then((res) => {
                if (res.status == 400) {
                    navigate("/register")
                }
                if (res.status == 404) {
                    navigate("/addressform")
                }
                if (res.status == 201) {
                    localStorage.setItem("ordersummary",JSON.stringify(OrderSummary))
                    navigate("/selectaddress")
                }
                return res.json()
            }).then((res) => {
            })
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            {cartitem.length !== 0 ?
                <>
                    <div className='cartcontainer'>
                        <div className='cart'>
                            <hr />
                            <h1>Cart</h1>
                            <table cellSpacing="30">
                                <thead>
                                    <tr>
                                        <th>Item</th>
                                        <th>Name</th>
                                        <th>Quantity</th>
                                        <th>Price</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>
                                {
                                    cartitem.map((item) => (
                                        <tbody key={item._id}>
                                            <tr>
                                                <td><img src="./dish.png" className='cartdishimg' /></td>
                                                <td>{item.dishname}</td>
                                                <td >
                                                    <span className='quantityicon'>
                                                        {item.quantity}
                                                    </span></td>
                                                <td>{item.price * item.quantity}</td>
                                                <td ><button className='removebtn' onClick={() => RemoveAddedItem(item._id)}>Remove</button></td>
                                            </tr>
                                        </tbody>
                                    ))
                                }
                            </table>
                        </div>
                        <div className="sidecart">
                            <h1>Summary</h1>
                            <hr />
                            <table cellSpacing="10">
                                <thead>
                                    <tr>
                                        <th className='left'>Products</th>
                                        <td className='right'>{totalamt}</td>
                                    </tr>
                                </thead>
                                <tbody>
                                    <th className='left'>Shipping</th>
                                    <td className='right'>49 Rs</td>
                                </tbody>
                            </table>
                            <hr  />
                            <table cellSpacing="10">
                                <tbody>
                                    <tr>
                                        <th className='left'>Total amount</th>
                                        <td className='right'>{finalamt} Rs</td>
                                    </tr>
                                </tbody>
                            </table>
                            <button className='checkoutbtn' onClick={placeorder}>Place Order </button>
                        </div>

                    </div >
                </>
                : (<div className='emptycart'><hr className='emptyline' /><h1 >Cart Is Empty</h1></div>)}
        </>
    )
}

export default Cart