import {createSlice} from "@reduxjs/toolkit"
import { jwtDecode } from "jwt-decode"

const initialState={
    isAuthenticated:false,
    user:null,
    token:null,
    otpAuth:null,
    Balance:"0"
}

const UserSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        userLogin:(state,actions)=>{
           const decoded=jwtDecode(actions.payload.token)
           state.isAuthenticated=true,
           state.user=actions.payload.user,
           state.token=actions.payload.token
           state.Balance=decoded.user.initialBalance
        },
        otpAuth:(state,actions)=>{
            state.otpAuth=actions.payload
        },
        userLogout:(state)=>{
            state.isAuthenticated=false,
            state.user=null,
            state.token=null,
            state.otpAuth=null
            state.Balance=null
        },
    }
})

export const {userLogin,userLogout,otpAuth}=UserSlice.actions

export default UserSlice.reducer