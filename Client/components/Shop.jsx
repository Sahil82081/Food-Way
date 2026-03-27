import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { host } from "../URL/urls"
function Shop() {
    const [shops, setShops] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        try {
            fetch(`${host}api/shops`, {
                method: "GET"
            })
                .then((res) => {
                    return res.json()
                }).then((res) => {
                    setShops(res.shops.filter((shop) =>
                        shop.Verified === true
                    ))
                })
        } catch (error) {
            res.send({ "Error": error })
        }

    }, [])

    const handleclick = (id) => {
        navigate(`/shop/${id}`)
    }

    return (
        <div>
            {
                shops.map((shop) => (
                    <div className='shop' key={shop._id} onClick={() => handleclick(shop._id)}>
                        <table >
                            <thead>
                                <tr className='shopattributes'>
                                    <th></th>
                                    <th></th>
                                    <th>Open</th>
                                    <th>Closed</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className='shopimg'>
                                        <img src="./store.png" />
                                    </td>
                                    <td className='shopdes'>
                                        <h1>{shop.hotelname}</h1>
                                        <p>{shop.description}</p>
                                    </td>
                                    <td className='timing'>{shop.openingtime}</td>
                                    <td className='timing'>{shop.closingtime}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                ))
            }
        </div>
    )
}

export default Shop