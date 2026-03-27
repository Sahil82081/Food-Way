import { configureStore } from "@reduxjs/toolkit"
import userReducer from '../feature/userReducer'

export const store = configureStore({
    reducer: userReducer
})