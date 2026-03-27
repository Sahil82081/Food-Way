import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { logout } from '../src/feature/userReducer'
import { useNavigate } from 'react-router-dom'


function Logout() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(logout())
        navigate('/')
    }, [])
    return (
        <>
        </>
    )
}

export default Logout