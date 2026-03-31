import { use } from "react"
import {useSelector} from "react-redux"
import ALogin from "../../pages/Admin/ALogin"
import {Outlet,Navigate} from "react-router-dom"

const AdminProtectedRoutes = () =>{
    const admin=useSelector((state)=>state.adminStore.isAuthenticated)
    if (!admin){
        console.log("admin not logged in")
        return <Navigate to="/adminLogin" />
    }
    return <Outlet />
}

export default AdminProtectedRoutes