import { createSlice } from '@reduxjs/toolkit'
const initialState =
{
    userdata: {
        firstname: "",
        lastname: "",
        email: "",
        dob: "",
        password: "",
        contact: "",
        gender: "Male"
    },
    usertoken: localStorage.getItem('usertoken'),
    hoteltoken: localStorage.getItem('hoteltoken'),
    hoteldetail: {},
    dish: null,
    editdish: JSON.parse(localStorage.getItem("editdish")) || null,
    addtocart: JSON.parse(localStorage.getItem("addeditem")) || [],
    addeditemquantity: JSON.parse(localStorage.getItem("addeditemquantity")) || {}
}
export const userslice = createSlice({
    name: "user",
    initialState,
    reducers: {

        storetoken: (state, action) => {
            localStorage.setItem('usertoken', action.payload)
            state.usertoken = action.payload
            state.UserInloggned = !!state.usertoken
        },
        logout: (state, action) => {
            localStorage.removeItem('usertoken')
            localStorage.removeItem('UserInloggned')
            state.UserInloggned = false
        },
        hotelstoretoken: (state, action) => {
            localStorage.setItem('hoteltoken', action.payload)
            state.hoteltoken = action.payload
            state.HotelInloggned = !!state.usertoken
        },
        notify: (state, action) => {
            state.notification()
        },
        hotellogout: (state, action) => {
            localStorage.removeItem('hoteltoken')
            localStorage.removeItem('HotelInloggned')
            state.UserInloggned = false
        },
        adddish: (state, action) => {
            state.dish = action.payload
        },
        editdish: (state, action) => {
            state.editdish = state.dish.find((item) => item._id === action.payload);
            state.editdish.edit = true
            localStorage.setItem("editdish", JSON.stringify(state.editdish))
        },
        setvalue: (state, action) => {
            state.editdish = action.payload
        },
        Addtocart: (state, action) => {
            const added = JSON.parse(localStorage.getItem("addeditem")) || []
            const updateditem = [...added, action.payload]
            localStorage.setItem("addeditem", JSON.stringify(updateditem))
            state.addtocart = updateditem
        },
        RemoveFromCart: (state, action) => {
            state.addtocart = action.payload
        },
        addedquantity: (state, action) => {
            const { id, quantity } = action.payload
            const updatedquantity = {
                ...state.addeditemquantity,
                [id]: quantity
            }
            state.addeditemquantity = updatedquantity
            localStorage.setItem('addeditemquantity', JSON.stringify(updatedquantity))
        },
        addhoteldetail: (state, action) => {
            state.hoteldetail = action.payload
        }
    }
})
export const { storetoken, logout, hotelstoretoken, hotellogout, adddish, editdish, setvalue, Addtocart, RemoveFromCart, addedquantity, addhoteldetail } = userslice.actions

export default userslice.reducer
