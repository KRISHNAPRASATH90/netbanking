import React from 'react';
import { FaHome, FaUser, FaExchangeAlt, FaSignOutAlt ,FaMoneyBillWave } from 'react-icons/fa';
import '../../assets/css/userIndex.css';
import { Link } from 'react-router-dom';
import { useDispatch,useSelector } from 'react-redux';
import {userLogout} from "../../Slicers/userSlice"
import { persistor } from '../../Store/Store';
import axios from 'axios';

const UserNavbar = () => {
  const dispatch=useDispatch()
   const userData=useSelector(state=>state.userStore.token)
  //  console.log(userData)
   const logoutUser=async()=>{
    try{
      const res=await axios.post("http://localhost:3000/user/logout",{},{
        headers:{
          Authorization:`Bearer ${userData}`
        }
        
      },{withCredentials:true})
      // console.log(res.data)
      dispatch(userLogout())
      await persistor.purge();
      navigate("/userLogin");
    }catch(err){
      console.log(err)
    }
    
  }
  const NavContent = [
    { name: "Home", path: "/userDashboard", icon: <FaHome className="me-1" />, id: 1 },
    { name: "Profile", path: "/profile", icon: <FaUser className="me-1" />, id: 2 },
    { name: "Transfer", path: "/transfer", icon: <FaExchangeAlt className="me-1" />, id: 3 },
    { name: "Transactions", path: "/UserTransactions", icon: <FaMoneyBillWave className="me-1" />, id: 5},
    { name: "Logout", icon: <FaSignOutAlt className="me-1" />, id: 4 ,onClick:logoutUser}
  ];
 
  return (
    <div className=" bg-light">
      {/* Top Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <Link className="navbar-brand fw-bold" to="/">MyBank</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-3">
            {NavContent.map((nav) => (
              <li key={nav.id} className="nav-item">
                {nav.onClick ? <a className="nav-link" onClick={nav.onClick}>{nav.icon}{nav.name}</a> :
                <Link className="nav-link" to={nav.path}>
                  {nav.icon}{nav.name}
                </Link>
                }
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default UserNavbar;
