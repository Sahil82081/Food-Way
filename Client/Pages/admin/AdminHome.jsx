import React, { useEffect, useState } from 'react'
import "../../src/style/admin/adminhome.css"
import { NavLink, Route, Router, Routes, useNavigate } from "react-router-dom"
import AdminHotelsInfo from './AdminHotelsInfo'
import AdminUsers from './AdminUsers'
import HotelRequest from './HotelRequest'
import { host } from '../../URL/urls'
function AdminHome() {
  const admintoken = localStorage.getItem("admintoken")

  const [users, setUsers] = useState([])
  const [hotels, setHotel] = useState([])
  const [orders, setOrders] = useState([])

  const navigate = useNavigate()
  useEffect(() => {
    const userAuthentication = async () => {
      try {
        const res = await fetch(`${host}api/admin/getalldata`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "Authorization": admintoken
          }
        })
        if (res.status == 401) {
          navigate("/adminlogin")
          return
        }
        const data = await res.json()
        setUsers(data.Users)
        setHotel(data.Hotel)
        setOrders(data.orders)
      } catch (error) {
        console.log(error)
      }
    }
    userAuthentication()
  }, [admintoken])
  return (
    <>
      <div className='adminoptions'>
        <ul>
          <li><NavLink to="/admin/users" className={({ isActive }) => (isActive ? "active_btn" : "")}>Users</NavLink></li>
          <li><NavLink to="/admin/hotels" className={({ isActive }) => (isActive ? "active_btn" : "")}>Hotels</NavLink></li>
          <li><NavLink to="/admin/hotelsrequest" className={({ isActive }) => (isActive ? "active_btn" : "")}>Hotel Request</NavLink></li>
        </ul>
        <hr className='admin_option_line' />
      </div>
      <Routes>
        <Route path='/users' element={<AdminUsers users={users} />} />
        <Route path='/hotels' element={<AdminHotelsInfo hotels={hotels} orders={orders} />} />
        <Route path='/hotelsrequest' element={< HotelRequest hotels={hotels} />} />
      </Routes>
    </>
  )
}
export default AdminHome