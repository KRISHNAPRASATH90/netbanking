import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useSelector,useDispatch } from 'react-redux';
import axios from 'axios';
import {useNavigate} from "react-router-dom"
import {otpAuth} from '../../Slicers/userSlice';

const Otp = () => {
  const userEmail=useSelector((store)=>store.userStore.user)
  console.log(userEmail)
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const [formData, setFormData] = useState({
    email:userEmail,
    otp:""
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    console.log("submiision worked")
    e.preventDefault();
    try{
      const response = await axios.post(
  "http://localhost:3000/user/CheckOtp",
  {
    email: formData.email,
    mailotp: formData.otp
  },
  { withCredentials: true }
);
      console.log(response.data)
      if (response.data.success == true){
        console.log("login success")
        dispatch(otpAuth({otpAuth:true}))
        navigate("/userDashboard")
      }
    }catch(err){
      if (err.response.status == 404){
        alert("No USB devices found")
      }else if (err.response.status == 401){
        alert("otp not matched")
      }else if (err.response.status == 403){
        alert("unAuthorized device")
      }
    }

  };

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ maxWidth: '400px', width: '100%' }}>
        <p className='text-danger text-center'>*dont refresh this page*</p>
        <p className='text-danger text-center'>*Put your pendrive in the USB port*</p>
        <h3 className="text-center mb-4">Enter OTP</h3>
    
          <form onSubmit={handleSubmit} className="animate__animated animate__fadeIn">
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input 
                type="email" 
                className="form-control" 
                id="email"
                name="email"
                value={formData.email}
                required readOnly
                placeholder="Enter your email"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="otp" className="form-label">OTP</label>
              <input 
                type="text" 
                className="form-control" 
                id="otp"
                name="otp"
                value={formData.otp}
                onChange={handleChange}
                required
                placeholder="Enter OTP"
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100" 
            >Check Otp
            </button>
          </form>
      </div>
    </div>
  );
};

export default Otp;
