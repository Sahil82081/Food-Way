import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
function UserHeader() {
    const Inloggned = useSelector((state) => state.UserInloggned || localStorage.getItem('UserInloggned'))
    return (
        <nav>
            <span>FoodWay</span>
            <ul>
                <li><NavLink
                    to="/"
                >Home
                </NavLink></li>
                <li><NavLink
                    to="/contact"
                >Contact
                </NavLink></li>
                {
                    Inloggned ?
                        <>
                            <li><NavLink
                                to="/logout"
                            >Logout
                            </NavLink></li>
                            <li><NavLink
                                to="/orders"
                            >My Order
                            </NavLink></li>
                            <li><NavLink
                                to="/user/profile"
                            >Profile
                            </NavLink></li>
                        </>
                        : <>
                            <li><NavLink
                                to="/login"
                            >Login
                            </NavLink></li>
                            <li><NavLink
                                to="/register"
                            >Register
                            </NavLink></li></>
                }
                <li><NavLink
                    to="/cart">
                    Cart
                </NavLink></li>
            </ul>
        </nav>
    )
}

export default UserHeader