import React from 'react'
import { NavLink } from 'react-router-dom'
function AdminUsers({ users }) {
  return (
    <div className="admin_container">
      <table cellSpacing="35" >
        <thead>
          <tr>
            <th>UserName</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Admin</th>
            <th>All Details</th>
          </tr>
        </thead>
        {
          users.map((user) => (
            <tbody key={user._id}>
              <tr>
                <td>{user.firstname}</td>
                <td>{user.email}</td>
                <td>{user.contact}</td>
                <td className='adminstatus'><span className={user.isadmin ? "color_green_true" : "color_red_false"}>{user.isadmin.toString()}</span></td>
                <td ><NavLink to={`/admin/userdetail/${user._id}`} className='add_detail_btn'>View</NavLink></td>
              </tr>
            </tbody>
          ))
        }
      </table>
    </div>
  )

}

export default AdminUsers