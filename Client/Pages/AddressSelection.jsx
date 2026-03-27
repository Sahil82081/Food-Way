import React, { useEffect, useState } from 'react'
import { useNavigate } from "react-router-dom"
import "../src/style/AddressSelect.css"
import { host } from '../URL/urls'

function AddressSelection() {
    const token = localStorage.getItem("usertoken") || ""
    const [selectedaddress, setSelectedAddress] = useState(null)
    const [exitaddress, setExistAddress] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const addressfetch = async () => {
            const res = await fetch(`${host}api/useraddress`, {
                method: "GET",
                headers: {
                    "Content-Type": "application",
                    "Authorization": token
                }
            })
            if (res.status == 400) {
                return navigate("/register")
            }
            const data = await res.json()
            if (data.length == 0) {
                navigate('/addressform')
            }
            setExistAddress(data.address)
        }
        addressfetch()
    }, [token])

    const handleradiochange = (id) => {
        setSelectedAddress(id)
    }
    const handlesubmission = (e) => {
        e.preventDefault()
        localStorage.setItem("address", selectedaddress)
        navigate("/ordersummary")
    }

    return (
        <>
            <div className='addresscontainer'>
                {exitaddress.length == 0 ? <><h1>Address</h1></> :
                    <form onSubmit={handlesubmission}>
                        <table className='addresstable' cellSpacing="35" >
                            <thead>
                                <tr>
                                    <th></th>
                                    <th className='addressheading'>Address</th>
                                </tr>
                            </thead>
                            {exitaddress.map((address) => (
                                <tbody key={address._id}>
                                    <tr>
                                        <td className='selectionfield'><input
                                            type="radio"
                                            value={address._id}
                                            checked={selectedaddress == address._id}
                                            name="address"
                                            onChange={() => handleradiochange(address._id)}
                                            required
                                        /></td>
                                        <td>
                                            <span className='addressfield'>
                                                <p> <b>Full Name :</b>  {address.fullname}<br />
                                                    <b>Phone No. :</b>  {address.phone} <br />
                                                    <b>Email :</b>  {address.email}<br />
                                                    <b> Gender :</b>  {address.gender} <br />
                                                    <b>Landmark :</b>  {address.landmark} City:{address.city} <br />
                                                    <b>State :</b>  {address.state} Country:{address.country} <br />
                                                    <b> Address :</b>  {address.address} <br />
                                                </p>
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            ))}
                        </table>
                        <div className='proccedbtn'>
                            <button>Proceed</button>
                        </div>
                    </form>
                }
            </div>
            <button className='add_address_btn' onClick={() => navigate('/addressform')}>ADD</button>
        </>
    )
}

export default AddressSelection