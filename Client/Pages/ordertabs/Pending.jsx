import React from 'react'
import { Link } from 'react-router-dom'

function Pending({ order }) {
  const userorder = order
  const Time = userorder.ordered[0].ordertime
  const dishes = userorder.ordered[0].dish
  const hotelinfo = userorder.ordered[0].hoteladdress
  const userinfo = userorder.ordered[0].clientaddress
  return (
    <>
      <div className='order' key={userorder._id}>
        <div className='orderdetail' >
          <div className='orderhoteldetail' >
            <img src="./restaurant.png" />
            <span>
              <h2>{hotelinfo.hotelname}</h2>
              <p>{hotelinfo.description}</p>
            </span>
            <span>
              <p className={`${userorder.Status == "Pending" ? "color_yellow":(userorder.Status == "Accepted" ? "color_green":"color_red")}`}>{userorder.Status}</p>
              <Link
                to={`/shop/${userorder.hotelid}`}
                className='view_hotel_menu'
              >
                View Menu
              </Link>
            </span>
          </div>
          <hr />
          <div className='dishinfo'>
            <table cellSpacing="10" >
              {
                dishes.map((dish) => (
                  <tbody key={dish._id}>
                    <tr>
                      <td>{dish.quantity} * {dish.dishname}</td>
                      <td>{dish.price * dish.quantity}</td>
                    </tr>
                  </tbody>
                ))
              }
              <tbody>
                <tr>
                  <td>Total Amount</td>
                  <td>{userorder.ordered[0].totalamt} Rs</td>
                </tr>
              </tbody>
            </table>
            <div className="orderaddress">
              <h2>Address :</h2><p style={{ color: '#c4c1c1' }}>{userinfo.fullname},{userinfo.address},{userinfo.city},{userinfo.state},{userinfo.country}near {userinfo.landmark} {userinfo.phone}</p>
            </div>
            <div className="orderaddress">
              <h2>Time :</h2><p style={{ color: '#c4c1c1' }}>{Time.time}</p>
            </div>
            <div className="orderaddress">
              <h2>Date :</h2><p style={{ color: '#c4c1c1' }}>{Time.date}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Pending