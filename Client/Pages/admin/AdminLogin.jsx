import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
// import '../src/style/admin/adminLogin.css'
import { toast } from 'react-toastify';
import { host } from '../../URL/urls';

function AdminLogin() {
  const navigate = useNavigate()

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

  const handleSubmission = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(`${host}api/adminlogin`, {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userdata)
      })
      const data = await res.json()
      if (data.error) {
        return toast.error(data.msg)
      } else {
        toast.success(data.msg)
      }
      localStorage.setItem("admintoken", data.token)
      localStorage.setItem("AdminInloggned", data.AdminInlogged)
      navigate('/admin/users')

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <h1>Admin Login</h1>
      <div className="main">
        <div>
          <img src="./admin-user-web.svg" className="admin_svg" alt="admin" />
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

export default AdminLogin