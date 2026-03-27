import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'

function ShopHeader() {

    const HotelInloggned = useSelector((state) => state.HotelInloggned || localStorage.getItem('HotelInloggned'))
    return (
        <>
            <nav>
                <span>FoodWay</span>
                <ul>
                    <li><NavLink
                        to="/hotel"
                    >Home
                    </NavLink></li>
                    {
                        HotelInloggned ?
                            <>
                                <li><NavLink
                                    to="/shoplogout"
                                >Logout
                                </NavLink></li>
                                <li><NavLink
                                    to="/hotel/profile"
                                >Profile
                                </NavLink></li>
                                <li><NavLink
                                    to="/hotel/orders"
                                >Order
                                </NavLink></li>
                                
                            </>
                            : <></>
                    }
                </ul>
            </nav>
        </>
    )
}

export default ShopHeader