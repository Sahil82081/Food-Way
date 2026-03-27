import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { hotelstoretoken } from '../src/feature/userReducer'
import { useNavigate } from 'react-router-dom'
import { host } from '../URL/urls'
function Shoplogin() {
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [hoteldata, setHotelData] = useState({
        email: "",
        password: "",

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
            fetch(`${host}api/shoplogin`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(hoteldata)
            }).then((res) => {
                return res.json()
            }).then((res) => {
                dispatch(hotelstoretoken(res.token))
                localStorage.setItem('HotelInloggned', true)
                navigate('/hotel')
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
                    <h1>Hotel Login</h1>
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

export default Shoplogin