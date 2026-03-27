import React, { useEffect } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

function AdminHeader() {
    const navigate = useNavigate()
    const AdminInloggned = localStorage.getItem('AdminInloggned')
    useEffect(() => {
        if (!AdminInloggned) {
            return navigate('/adminlogin')
        }
    }, [AdminInloggned])
    return (
        <nav>
            <span>FoodWay</span>
            <ul>
                <li><NavLink
                    to="/admin/users"
                >Home
                </NavLink></li>
                <li><NavLink
                    to="/contact"
                >Contact
                </NavLink></li>
                {
                    AdminInloggned ?
                        <>
                            <li><NavLink
                                to="/admin/logout"
                            >Logout
                            </NavLink></li>
                            <li><NavLink
                                to="/admin/profile"
                            >Profile
                            </NavLink></li>
                        </>
                        : <></>
                }
            </ul>
        </nav>
    )
}

export default AdminHeader