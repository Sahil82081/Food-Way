import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';
import { host } from '../../URL/urls';

function HotelRequest({ hotels }) {
    const admintoken = localStorage.getItem("admintoken")
    const [unverifiedhotels, setUnVerifiedHotels] = useState([])
    useEffect(() => {
        setUnVerifiedHotels(hotels.filter((hotel) => !hotel.Verified))
    }, [hotels])

    const handleAccepbtn = async (id) => {
        try {
            setUnVerifiedHotels((prev) => prev.filter((hotel) => hotel._id != id))
            const res = await fetch(`${host}api/admin/verifyhotel/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": admintoken
                }
            })
            const data = await res.json()
            toast.success(data.msg)
        } catch (error) {
            console.log(error)
        }
    }
    const handleRejectbtn = async (id) => {
        try {
            setUnVerifiedHotels((prev) => prev.filter((hotel) => hotel._id != id))
            const res = await fetch(`${host}api/admin/rejecthotel/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": admintoken
                }
            })
            const data = await res.json()
            toast.success(data.msg)


        } catch (error) {
            console.log(error)
        }
    }
    return (
        <>{
            unverifiedhotels.length == 0 ? <h1 style={{ color: 'grey' }}>No Request Here</h1> :
                <table className='hotelreq' cellSpacing="35">
                    <thead>
                        <tr>
                            <td>Hotel Name</td>
                            <td>Email</td>
                            <td>Phone</td>
                            <td></td>
                            <td></td>
                        </tr>
                    </thead>
                    {

                        unverifiedhotels.map((hotel) => (
                            <tbody key={hotel._id}>
                                <tr>
                                    <td>{hotel.hotelname}</td>
                                    <td>{hotel.email}</td>
                                    <td>{hotel.contact}</td>
                                    <td><button
                                        className='Accept_btn'
                                        onClick={() => handleAccepbtn(hotel._id)}>
                                        Accept</button></td>
                                    <td><button
                                        className='Reject_btn'
                                        onClick={() => handleRejectbtn(hotel._id)}>Reject</button></td>
                                </tr>
                            </tbody>
                        ))}
                </table>}
        </>
    )
}

export default HotelRequest