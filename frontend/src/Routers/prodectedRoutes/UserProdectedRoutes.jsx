import React from 'react'
import {useSelector} from 'react-redux'
import { Outlet,Navigate } from 'react-router-dom'
import { store } from '../../Store/Store'
const UserProdectedRoutes=()=>{
    const storeVal=useSelector((store)=>store.userStore.isAuthenticated)
    const otpAuth=useSelector((store)=>store.userStore.otpAuth)
    if (!storeVal && !otpAuth){
        console.log("user not logged in")
        return <Navigate to="/userLogin" /> 
    }
    return <Outlet />
}

export default UserProdectedRoutes