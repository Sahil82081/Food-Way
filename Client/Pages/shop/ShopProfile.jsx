import React, { useEffect, useState } from 'react'
import "../../src/style/hotel/hotelprofile.css"
import { host } from "../../URL/urls"
function ShopProfile() {
    const [hoteldetail, setHotelDetail] = useState({})
    const [token, setToken] = useState(localStorage.getItem('hoteltoken'))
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
                    setHotelDetail(res.hoteldetail)
                })
            } catch (error) {
                console.log(error)
            }
        }
        fetchdata()
    }, [token])

    return (
        <>
            <h1>My Profile</h1>
            <hr className='line' />
            <div className="profile">
                <div className='Profileinfo'>
                    <div className="infofield">
                        <label htmlFor="hotelname">Hotel Name  :</label>
                        <input
                            id='hotelname'
                            type="text"
                            value={hoteldetail.hotelname}
                        />
                    </div>
                    <div className="infofield">
                        <label htmlFor="ownername">Owner Name  :</label>
                        <input type="text"
                            id='ownername'
                            value={hoteldetail.ownername} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="openingtime">Opening Time :</label>
                        <input type="text"
                            id='openingtime'
                            value={hoteldetail.hotelname} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="closingtime">Closing Time :</label>
                        <input
                            type="text"
                            id='closingtime'
                            value={hoteldetail.closingtime} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="email">E-mail :</label>
                        <input
                            type="text"
                            id='email'
                            value={hoteldetail.email} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="password">Password :</label>
                        <input
                            type="text"
                            id='password'
                            value={hoteldetail.password} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="contact">Contact :</label>
                        <input
                            type="text"
                            id='contact'
                            value={hoteldetail.contact} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="city">City :</label>
                        <input
                            type="text"
                            id='city'
                            value={hoteldetail.city} />
                    </div>
                    <div className="infofield">
                        <label htmlFor="address">Address :</label>
                        <input
                            type="text"
                            id='address'
                            value={hoteldetail.address} />
                    </div>
                    <div className='profilerditbtn'>
                        <button>Edit</button>
                    </div>
                </div>
                <div className='profileimg'>
                    <img src="../../public/store.png" alt="" />
                    <input
                        type="text"
                        value={hoteldetail.description} />
                </div>
            </div>
        </>
    )
}
export default ShopProfile