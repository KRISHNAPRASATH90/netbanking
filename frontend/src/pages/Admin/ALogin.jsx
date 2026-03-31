// src/components/LoginForm.jsx
import React, { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import axios from 'axios';
import {useDispatch} from "react-redux"
import {adminLogin} from "../../Slicers/adminSlice"


const ALogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const dispatch=useDispatch()
  const handleLogin = async(e) => {
    e.preventDefault();
    const loginData = { email, password };
    if (email == "" && password == "") {
      alert("Please enter email and password");
    }
    try{
      const response = await axios.post("http://localhost:3000/admin/",loginData,{withCredentials:true})
      .then(response=>{
        if(response.data.success == true){
          
          dispatch(adminLogin(loginData))
          console.log("login success")
          navigate("/dashboard")
        }
      })
    }catch(error){
      if (error.response.status == 401) {
        alert("Login Failed:Invalid credentials");
      }else if(error.response.status == 500){
        alert("Internal Server Error")
      }else if(error.response.status == 404){
        alert("User not found")
      }
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 bg-light">
      <div className="card shadow p-4 w-100" style={{ maxWidth: '400px' }}>

        <div className="animate__animated animate__fadeInDown">
          <h3 className="text-center mb-4 text-primary">Admin Login</h3>
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">username</label>
              <input
                type="text"
                className="form-control"
                id="email"
                required
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-3">Login</button>
          </form>
          <Link to="/" className="btn btn-warning w-100">back</Link>
        </div>

      </div>
    </div>
  );
};

export default ALogin;
