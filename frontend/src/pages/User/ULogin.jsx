// src/components/LoginForm.jsx
import React, { useState } from 'react';
import {Link,useNavigate} from "react-router-dom";
import axios from 'axios';
import {useDispatch,useSelector} from "react-redux"
import {userLogin} from "../../Slicers/userSlice"

const ULogin = () => {
  const [formData, setFormData] = useState({})
  const dispatch=useDispatch()
  const navigate=useNavigate()
  const storeVal=useSelector((store)=>store.userStore)
  console.log(storeVal)
  const formHandle=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const handleLogin = async(e) => {
    e.preventDefault();
    console.log(formData)
    try{
      const response=await axios.post("http://localhost:3000/user/login",formData,{withCredentials:true})
      console.log(response.data)
      if (response.data.success == true){
        console.log("login success")
        dispatch(userLogin({user:formData.email,token:response.data.token,isAuthenticated:true}))
        navigate("/Otp")
      }
    }catch(err){
      console.log("login err"+err.response.status)
      if(err.response.status == 404){
        alert("User not found or unauthorized device");
      }else if(err.response.status == 401){
        alert("Login Failed:Invalid credentials");
      }else if(err.response.status == 500){
        alert("Internal Server Error")
      }
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow p-4 w-100" style={{ maxWidth: '400px' }}>
        <div className="animate__animated animate__fadeInDown">
          <h3 className="text-center mb-4 text-primary">User Login</h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email address</label>
              <input
                type="email"
                className="form-control"
                id="email"
                required
                placeholder="Enter email"
                name='email'
                onChange={formHandle}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                id="password"
                required
                placeholder="Enter password"
                name='password'
                onChange={formHandle}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">Login</button>
          </form>
          <Link to="/" className="btn btn-secondary w-100 mt-3">Back</Link>
        </div>

      </div>
    </div>
  );
};

export default ULogin;
