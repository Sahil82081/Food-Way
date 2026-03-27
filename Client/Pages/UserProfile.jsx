import React, { useEffect, useState } from 'react'
import "../src/style/userprofile.css"
import {useNavigate} from "react-router-dom"
import { host } from "../URL/urls"

function UserProfile() {
  const token = localStorage.getItem("usertoken")
  const [userdata, setUserData] = useState({})
  const [address, setAddress] = useState([])
  const navigate =useNavigate()

  useEffect(() => {
    const fectuserdata = async () => {
      await fetch(`${host}api/user/profile`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token
        }
      })
        .then(res => res.json())
        .then((res) => {
          setUserData(res.userdata)
          setAddress(res.userdata.address)
        })
    }
    fectuserdata();
  }, [])

  const addaddress = () => {
    navigate("/addressform")
  }
  return (
    <>
      <h1>My Profile</h1>
      <hr className='address_line'/>
      <div className="profile_container">
        <div>
          <span><p>First Name :</p> <input type="text" value={userdata.firstname} /></span>
          <span><p>Last Name :</p> <input type="text" value={userdata.lastname} /></span>
          <span><p>Email :</p> <input type="text" value={userdata.email} /></span>
          <span><p>Date of Birth :</p> <input type="text" value={userdata.dob} /></span>
          <span><p>Contact No. :</p> <input type="text" value={userdata.contact} /></span>
          <span><p>Gender :</p> <input type="text" value={userdata.gender} /></span>
          <span><p>Address : </p>{address.map((add) => (
            <div className='user_address' key={add._id}>{add.fullname} {add.address}<br />{add.landmark} {add.city} {add.state}<br /> {add.country} {add.phone}</div>
          ))}</span>
          <span><button className='add_address_btn' onClick={addaddress}>Add Address</button></span>
        </div>
      </div>
    </>
  )
}

export default UserProfile