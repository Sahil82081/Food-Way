import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { hotellogout } from '../../src/feature/userReducer'

function ShopLogout() {

    const navigate = useNavigate()
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(hotellogout())
        navigate('/')
    }, [])
    return (
        <></>
    )
}

export default ShopLogout