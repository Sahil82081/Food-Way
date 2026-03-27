import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { NavLink, useLocation } from 'react-router-dom'
import ShopHeader from './Shop/ShopHeader'
import UserHeader from './User/UserHeader'
import AdminHeader from './admin/AdminHeader'

function Header() {

    const location = useLocation();
    const [isadminpage, setAdminPage] = useState('')
    const [isHotelPage, setIsHotelPage] = useState('');

    useEffect(() => {
        if (location.pathname.startsWith("/hotel")) {
            setIsHotelPage(true)
        }
        else {
            setIsHotelPage(false)
        }


        if (location.pathname.startsWith("/admin")) {
            setAdminPage(true)
        }
        else {
            setAdminPage(false)
        }

    }, [location.pathname]);

    return (
        <>

            {isHotelPage ? <ShopHeader /> : (isadminpage ? <AdminHeader /> : <UserHeader />)}

        </>
    )
}

export default Header