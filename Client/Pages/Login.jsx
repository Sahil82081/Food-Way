import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import '../src/style/Login.css'
import { storetoken } from '../src/feature/userReducer'
import { toast } from 'react-toastify';
import { host } from '../URL/urls'

function Login() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [userdata, setUserdata] = useState({
    email: "",
    password: "",
  })

  const handeChanges = (e) => {
    const name = e.target.name
    const value = e.target.value
    setUserdata((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmission = (e) => {
    e.preventDefault()
    try {
      fetch(`${host}api/login`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userdata)
      }).then((res) => {
        return res.json()
      }).then((res) => {
        dispatch(storetoken(res.token))
        localStorage.setItem('UserInloggned', true)
        toast.success(res.message)
        console.log(res)
        navigate('/')
      })
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
<h1>Login</h1>
      <div className="main">
        <div className='login_img'>
          <img src="./form.png" alt="" />
        </div>
        <form onSubmit={handleSubmission}>
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            onChange={handeChanges}
            value={userdata.email}
            placeholder="Enter your email" required />
          <label htmlFor="password">Password:</label>
          <input type="password"
            id="password"
            name="password"
            onChange={handeChanges}
            placeholder="Enter your password"
            value={userdata.password}
          />
          <div className="wrap">
            <button type="submit">
              Login
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default Login