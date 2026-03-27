import React, { useState } from 'react'
import '../src/style/Registration.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
import { host } from '../URL/urls';

function AddresForm() {
    const navigate = useNavigate()
    const [delivery, setDelivery] = useState({
        fullname: "",
        phone: "",
        email: "",
        gender: "",
        landmark: "",
        city: "",
        state: "",
        country: "",
        address: ""
    })
    const token = localStorage.getItem('usertoken') || ""

    const handleSubmission = (e) => {
        e.preventDefault()
        try {
            fetch(`${host}api/address`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    "Authorization": token
                },
                body: JSON.stringify(delivery)
            }).then((res) => {
                if (res.status == 201) {
                    toast.success("Address Saved")
                    navigate('/cart')
                }
                return res.json()
            }).then((res) => {
                console.log(res)
            })
        } catch (error) {
            console.log(error)
        }
    }
    const handeChanges = (e) => {
        const name = e.target.name
        const value = e.target.value
        setDelivery((prev) => ({
            ...prev,
            [name]: value
        }))
    }
    return (
        <>
            <p className='heading'>Delivery Address</p>
            <div className="main">
                <div>
                    <img src=".tracking.png" />
                </div>
                <form onSubmit={handleSubmission}>
                    <label htmlFor="fullname">Full Name</label>
                    <input type="text"
                        id="fullname"
                        name="fullname"
                        onChange={handeChanges}
                        value={delivery.fullname}
                        placeholder="Enter your first name" required />

                    <label htmlFor="phone">Contact:</label>
                    <input type="text"
                        id="phone"
                        name="phone"
                        onChange={handeChanges}
                        value={delivery.phone}
                        placeholder="Enter your Mobile Number" required
                        maxLength="10" />

                    <label htmlFor="email">Email:</label>
                    <input type="email"
                        id="email"
                        name="email"
                        onChange={handeChanges}
                        value={delivery.email}
                        placeholder="Enter your email" required />

                    <label htmlFor="gender">Gender:</label>
                    <select id="gender"
                        name="gender"
                        onChange={handeChanges}
                        value={delivery.gender}
                        required>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>

                    <label htmlFor="landmark">Landmark:</label>
                    <input type="text"
                        id="landmark"
                        name="landmark"
                        onChange={handeChanges}
                        value={delivery.landmark}
                        placeholder="Enter your password"
                    />
                    <label htmlFor="city">City:</label>
                    <input type="text"
                        id="city"
                        name="city"
                        onChange={handeChanges}
                        value={delivery.city}
                        placeholder="Enter your City"
                    />
                    <label htmlFor="state">State:</label>
                    <input type="text"
                        id="state"
                        name="state"
                        onChange={handeChanges}
                        value={delivery.state}
                        placeholder="Enter your State"
                    />
                    <label htmlFor="country">Country:</label>
                    <input type="text"
                        id="country"
                        name="country"
                        onChange={handeChanges}
                        value={delivery.country}
                        placeholder="Enter your password"
                    />
                    <label htmlFor="address">Address:</label>
                    <textarea type="text"
                        id="address"
                        name="address"
                        onChange={handeChanges}
                        value={delivery.address}
                        placeholder="Enter your password"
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

export default AddresForm