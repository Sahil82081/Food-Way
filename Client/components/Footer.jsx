import React from 'react'
import { NavLink } from 'react-router-dom'
import '../src/style/footer.css'
import { useSelector } from "react-redux"

function Footer() {


  const Inloggned = useSelector((state) => state.UserInloggned || localStorage.getItem('UserInloggned'))
  const HotelInloggned = useSelector((state) => state.HotelInloggned || localStorage.getItem('HotelInloggned'))
  const AdminInloggned = localStorage.getItem('AdminInloggned')
  return (
    <>
      <footer className="footer">
        <div className="footer_container">
          <div className="row">
            <div className="footer-col">
              <h4>company</h4>
              <ul>
                <li><NavLink to="#">about us</NavLink></li>
                <li><NavLink to="#">our services</NavLink></li>
                <li><NavLink to="#">privacy policy</NavLink></li>
                <li><NavLink to="#">affiliate program</NavLink></li>
              </ul>
            </div>
            {Inloggned || HotelInloggned ? "" : 
            <div className="footer-col">
              <h4>Join Us</h4>
              <ul>
                <li><NavLink to="shopregistration">Register Your Hotel</NavLink></li>
                <li><NavLink to="shoplogin">Hotel login</NavLink></li>
                <li><NavLink to="/adminlogin">Admin login</NavLink></li>
              </ul>
            </div>}

            <div className="footer-col">
              <h4>get help</h4>
              <ul>
                <li><NavLink to="#">FAQ</NavLink></li>
                <li><NavLink to="#">shipping</NavLink></li>
                <li><NavLink to="#">returns</NavLink></li>
                <li><NavLink to="#">order status</NavLink></li>
                <li><NavLink to="#">payment options</NavLink></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>online shop</h4>
              <ul>
                <li><NavLink to="#">watch</NavLink></li>
                <li><NavLink to="#">bag</NavLink></li>
                <li><NavLink to="#">shoes</NavLink></li>
                <li><NavLink to="#">dress</NavLink></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer