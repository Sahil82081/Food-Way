import React, { useState } from 'react'
import '../src/style/Registration.css'
import { host } from '../URL/urls'
function ShopResgister() {

    const [hoteldata, setHotelData] = useState({
        hotelname: "",
        ownername: "",
        openingtime: "",
        closingtime: "",
        email: "",
        password: "",
        contact: "",
        city: "",
        address: "",
        img: "",
        description: ""
    })

    const handeChanges = (e) => {
        const name = e.target.name
        const value = e.target.value
        setHotelData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmission = (e) => {
        e.preventDefault()

        try {
            fetch(`${host}api/shopregistration`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(hoteldata)
            }).then((res) => {
                return res.json()
            }).then((res) => {
                console.log(res)
                setHotelData({
                    hotelname: "",
                    ownername: "",
                    openingtime: "",
                    closingtime: "",
                    email: "",
                    password: "",
                    contact: "",
                    city: "",
                    address: "",
                    image: "",
                    description: ""
                })
            })
        } catch (error) {
            res.send({ "Error": error })
        }
    }
    
    return (
        <>
            <div className="main">
                <div>
                    <img className='bikeimg' src="https://img.icons8.com/plasticine/100/deliver-food.png" alt="deliver-food" />
                </div>
                <form onSubmit={handleSubmission}>
                    <h1>Hotel Registration</h1>
                    <label htmlFor="hotelname">Hotel Name :</label>
                    <input type="text"
                        id="hotelname"
                        name="hotelname"
                        onChange={handeChanges}
                        value={hoteldata.hotelname}
                        placeholder="Enter your Hotel name" required />

                    <label htmlFor="ownername">Owner Name:</label>
                    <input type="text"
                        id="ownername"
                        name="ownername"
                        onChange={handeChanges}
                        value={hoteldata.ownername}
                        placeholder="Enter Owner name" required />

                    <label htmlFor="openingtime">Opening Time</label>
                    <input type="text"
                        id="openingtime"
                        name="openingtime"
                        onChange={handeChanges}
                        value={hoteldata.openingtime}
                        placeholder="Enter Opening Time" required />
                    <label htmlFor="closingtime">Closing Time</label>
                    <input type="text"
                        id="closingtime"
                        name="closingtime"
                        onChange={handeChanges}
                        value={hoteldata.closingtime}
                        placeholder="Enter Closing Time" required />

                    <label htmlFor="email">Email:</label>
                    <input type="email"
                        id="email"
                        name="email"
                        onChange={handeChanges}
                        value={hoteldata.email}
                        placeholder="Enter your email" required />
                    <label htmlFor="password">Password:</label>
                    <input type="password"
                        id="password"
                        name="password"
                        onChange={handeChanges}
                        value={hoteldata.password}
                        placeholder="Enter your password"
                        required
                    />
                    <label htmlFor="contact">Contact:</label>
                    <input type="text"
                        id="contact"
                        name="contact"
                        onChange={handeChanges}
                        value={hoteldata.contact}
                        placeholder="Enter your Contact Number" required
                        maxLength="10" />
                    <label htmlFor="city">City:</label>
                    <input type="text"
                        id='city'
                        name="city"
                        onChange={handeChanges}
                        value={hoteldata.city}
                        placeholder="City"
                        required
                    />
                    <label htmlFor="address">Address:</label>
                    <input type="text"
                        id='address'
                        name="address"
                        onChange={handeChanges}
                        value={hoteldata.address}
                        placeholder="Enter Hotel Address"
                        required
                    />
                    <label htmlFor="img">Hotel Image</label>
                    <label htmlFor="description">Description:</label>
                    <textarea type="text"
                        id='description'
                        name="description"
                        onChange={handeChanges}
                        value={hoteldata.description}
                        placeholder="Tell Something About Your Hotel"
                        required
                    />
                    <div className="wrap">
                        <button type="submit">
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default ShopResgister