import React, { useEffect } from 'react'
import { useNavigate } from "react-router-dom"
function AdminLogout() {
    const navigate = useNavigate()
    useEffect(() => {
            localStorage.clear()
            navigate("/")
    }, [])
    return (
        <></>
    )
}

export default AdminLogout