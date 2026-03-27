import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import "../../src/style/hotel/hotelhome.css"
import { useDispatch, } from 'react-redux'
import { adddish, addhoteldetail, editdish } from '../../src/feature/userReducer'
import { host } from '../../URL/urls'
import { toast } from 'react-toastify';

function ShopHome() {

    const [token, setToken] = useState(localStorage.getItem('hoteltoken'))
    const [hoteldetail, setHotelDetail] = useState({ dishes: [] })
    const navigate = useNavigate()
    const dispatch = useDispatch()

    useEffect(() => {
        async function fetchdata() {
            try {
                await fetch(`${host}api/hotel`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "applicaion/json",
                        "Authorization": token
                    }
                }).then((res) => (
                    res.json()
                )).then((res) => {
                    dispatch(addhoteldetail(res.hoteldetail))
                    setHotelDetail(res.hoteldetail)
                    dispatch(adddish(res.hoteldetail.dishes))

                })
            } catch (error) {
                console.log(error)
            }
        }
        fetchdata()
    }, [token])

    const removedish = (id) => {
        setHotelDetail((prev) => (
            { ...prev, dishes: prev.dishes.filter((dish) => (dish._id != id)) }
        ))
        try {
            fetch(`${host}api/hotel/removedish/${id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "applicaion/json",
                    "Authorization": token
                }
            }).then((res) => (
                res.json()
            )).then((res) => {
            })

        } catch (error) {
            console.log(error)
        }

    }

    const editdishitem = (id) => {
        dispatch(editdish(id))
        navigate("/hotel/additem")
    }

    return (
        <>
            <div>
                <div className='searchbar'>
                    <form className='search_field'>
                        <input type="text" />
                        <button>Serach</button>
                    </form>
                    <button onClick={() => navigate('/hotel/additem')}>Add Dishes</button>
                </div>
                <div>
                    <table className='dishes' cellSpacing='35'>
                        {
                            hoteldetail.dishes.map((dish) => (
                                <tbody key={dish._id}>
                                    <tr>
                                        <td><img src="./dish.png" alt="" className='dishesimg' /></td>
                                        <td>{dish.dishname}</td>
                                        <td>{dish.price}</td>
                                        <td><button className='removebtn' onClick={() => removedish(dish._id)}>Remove</button></td>
                                        <td><button className='editbtn' onClick={() => editdishitem(dish._id)}>Edit</button></td>
                                    </tr>
                                </tbody>
                            ))
                        }
                    </table>
                </div>
            </div >
        </>
    )
}

export default ShopHome