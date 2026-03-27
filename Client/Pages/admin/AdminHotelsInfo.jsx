import React from 'react'
import { NavLink } from 'react-router-dom'
function AdminHotelsInfo({hotels,orders}) {
  return (
    <>
      <div className='admin_container'>
        <table cellSpacing="35">
          <thead>
            <tr>
              <th>Hotel Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Total Orders</th>
              <th>View</th>
            </tr>
          </thead>
          {
            hotels.map((hotel) => (
              <tbody key={hotel._id}>
                <tr>
                  <td>{hotel.hotelname}</td>
                  <td>{hotel.email}</td>
                  <td>{hotel.contact}</td>
                  <td>{orders.filter((order)=>(
                    order.hotelid==hotel._id
                  )).length}</td>
                  <td><NavLink className='add_detail_btn'>View</NavLink></td>
                </tr>
              </tbody>
            ))
          }
        </table>
      </div>
    </>
  )
}

export default AdminHotelsInfo