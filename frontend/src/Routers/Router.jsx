import {Routes,Route,Navigate} from "react-router-dom"
import Index from "../pages/Index"
import ALogin from "../pages/Admin/ALogin"
import ULogin from "../pages/User/ULogin.jsx"
import Dashboard from "../pages/Admin/Dashboard"
import AddCustomer from "../pages/Admin/AddCustomer.jsx"
import AdminProtectedRoutes from "./prodectedRoutes/adminProdectedRoutes"
import ViewCustomer from "../pages/Admin/ViewCustomer.jsx"
import UserProdectedRoutes from "./prodectedRoutes/UserProdectedRoutes.jsx"
import UserDashboard from "../pages/User/UserDashboard.jsx"
import Otp from "../pages/User/Otp.jsx"
import Profile from "../pages/User/Profile.jsx"
import Transfer from "../pages/User/Transfer.jsx"
import Transactions from "../pages/Admin/Transactions.jsx"
import UserTransactions from "../pages/User/UserTransactions.jsx"
const Router=()=>{
    return(
        <>
        <Routes>
            <Route path="/" element={<Index />} />
            {/* admin */}
            <Route path="/adminLogin" element={<ALogin />} />
            <Route path="/userLogin" element={<ULogin />} />
            <Route element={<AdminProtectedRoutes />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/add-customer" element={<AddCustomer />} />
                <Route path="/view-customers" element={<ViewCustomer />} />
                <Route path="/Transection" element={<Transactions />} />
            </Route>
            <Route element={<UserProdectedRoutes />}>
                <Route path="/Otp" element={<Otp />} />
                <Route path="/userDashboard" element={<UserDashboard />} />
                <Route path="/profile" element={<Profile />}/>
                <Route path="/transfer" element={<Transfer />} />
                <Route path="/UserTransactions" element={<UserTransactions />} />
            </Route>
            
        </Routes>
        </>
    )
}

export default Router