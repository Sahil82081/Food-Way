import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { host } from '../../URL/urls'
function User_Detail() {
    const [userinfo, setUserInfo] = useState({})
    const [address, setAddress] = useState([])
    const [orders, setOrders] = useState([])
    const admintoken = localStorage.getItem("admintoken")
    const { id } = useParams()
    useEffect(() => {
        const fetchinfo = async () => {
            try {
                await fetch(`${host}api/admin/userdetail/${id}`, {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": admintoken
                    }
                })
                    .then((res) => res.json())
                    .then((res) => {
                        setUserInfo(res.user)
                        setAddress(res.user.address)
                        setOrders(res.user.ordered)
                        console.log(res.user.ordered)
                    })
            } catch (error) {
                console.log(error)
            }
        }
        fetchinfo()
    }, [])
    return (
        <>
            <div className='admin_container'>
                <h1> More Detail</h1>
                <div className='userinfo_box'>
                    <span><b>Full Name :</b>{userinfo.firstname}</span>
                    <span><b>Last Name :</b>{userinfo.lastname}</span>
                    <span><b>Contact no. :</b>{userinfo.contact}</span>
                    <span><b>Gender :</b>{userinfo.gender}</span>
                    <span className='address_box'><b>Address :</b>{address.map((add) => (
                        <div className='admin_address'>{add.fullname} {add.address}<br />{add.landmark} {add.city} {add.state}<br /> {add.country} {add.phone}</div>
                    ))}</span>
                    <span className='address_box'><b>Ordered :</b>
                        <div className='admin_order_grid'>
                            {orders.map((order) => (
                                <div className='admin_address'>
                                    <div>
                                        <span>Dish :</span>
                                        <span className='dishname'>
                                            {order.ordered[0].dish.map((dish) => <p>{dish.dishname} * ({dish.quantity})  {dish.price} {dish.totalamt}</p>)}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </span>
                </div>
            </div>
        </>
    )
}

export default User_Detail