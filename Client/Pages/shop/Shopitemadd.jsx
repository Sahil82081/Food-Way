import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from "react-router-dom"
import "../../src/style/Registration.css"
import { editdish, setvalue } from '../../src/feature/userReducer'
import { host } from '../../URL/urls'
import { toast } from 'react-toastify';

function Shopitemadd() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [dish, setDish] = useState(useSelector((state) => state.editdish) || {
        dishname: "",
        price: "",
        description: ""
    })
    const [token, setToken] = useState(useSelector((state) => state.hoteltoken))

    const handleSubmission = async (e, id) => {
        e.preventDefault()

        if (dish.edit) {
            try {
                await fetch(`${host}api/hotel/editdish/${id}`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        'Authorization': token
                    },
                    body: JSON.stringify(dish)
                }).then((res) => res.json())
                    .then((res) => {
                        toast.success(res.message)
                        localStorage.removeItem('editdish')
                        dispatch(setvalue(false))
                        navigate("/hotel")
                    }
                    )

            } catch (error) {
                console.log(error)
            }
            return
        }


        try {

            console.log("fetching....")
            await fetch(`${host}api/dishadd`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    'Authorization': token
                },
                body: JSON.stringify(dish)
            }).then((res) => (
                res.json()
            )).then((res) => {
                console.log(res.message)
                navigate('/hotel')
            })
        } catch (error) {
            console.log(error)
        }
    }


    const handeChanges = (e) => {
        const name = e.target.name
        const value = e.target.value
        setDish({
            ...dish,
            [name]: value
        })
    }

    return (
        <>

            <div className="main">
                <div>
                    <img src="../public/serving-dish.png" />
                </div>
                <form onSubmit={(e) => handleSubmission(e, dish._id)}>
                    <label htmlFor="name">Dish Name :</label>
                    <input type="text"
                        id="name"
                        name="dishname"
                        value={dish.dishname}
                        onChange={handeChanges}
                        placeholder="Enter your Dish name" required />

                    <label htmlFor="price">Price :</label>
                    <input type="text"
                        id="price"
                        name="price"
                        value={dish.price}
                        onChange={handeChanges}
                        placeholder="Enter Dish Price" required />

                    <label htmlFor="des">Description :</label>
                    <textarea type="text"
                        id="des"
                        name="description"
                        value={dish.description}
                        onChange={handeChanges}
                        placeholder="Tell Something About Your Dish" required />
                    <div className="wrap">
                        {
                            dish.edit ?
                                <button type="submit" >
                                    Edit
                                </button> :
                                <button type="submit">
                                    Submit
                                </button>
                        }
                    </div>
                </form>
            </div>



        </>
    )
}

export default Shopitemadd