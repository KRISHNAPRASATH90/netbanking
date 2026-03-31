import axios from "axios"
import Dashboard from "./Dashboard"
import { useState,useEffect } from "react"
import { useNavigate } from "react-router-dom"

const AddCustomer=()=>{
    const textcolor={color:"red"}
    const [formData,setFormData]=useState({})
    const navigate=useNavigate()
    useEffect(()=>{
        axios.get("http://localhost:3000/admin/sessionAuth",{withCredentials:true})
        .then(res=>{
            if (!res.data.authenticated){
                navigate("/adminLogin")
            }
        })
    },[])
    function handlform(e){
        setFormData({
            ...formData,[e.target.name]:e.target.value
        })
        console.log(formData)

    }
    const Physicalkey=async()=>{
        try{
            const response=await axios.get("http://localhost:3000/admin/physicalkey")
            .then(response=>{
                if (response.data.status == true){
                    document.getElementById("demo").innerHTML="usb connected"
                    document.getElementById("demo").style.color="green"
                    console.log(response.data)
                    setFormData({...formData,vendorId:response.data.vendorId,productId:response.data.productId})
                }   
            })
        }catch(error){
            if (error.response.status == 404){
                alert("USB not found")
            }
        }   
    }
    const submitForm=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post("http://localhost:3000/admin/createUser",formData)
            if (response.data.status == true){
                alert("customer created")
                window.location.reload(true)
            }else{
                alert("customer not created")
            }
        }catch(error){
            if (error.response.status == 500){
                alert("Internal Server Error")
            }
            if(error.response.status == 401){
                alert("usb cannot read")
            }
        }
    }
    return <>
    <div style={{display:"grid",gridTemplateColumns:"21% 79%"}}>
        <Dashboard />
        <div width="100%">
            <center><h1>Add Customer</h1></center>
            <br />
            <form onSubmit={submitForm}>
                <div className="row">
                    <div className="col-6">
                        <div className="mb-3">
                            <label htmlFor="">Account Number</label>
                            <input type="text" name="AccountNumber" onChange={handlform} className="form-control"  />
                        </div>
                        <div className="mb-3">
                            <label htmlFor=""> Customer Name</label>
                            <input type="text" name="customerName" onChange={handlform} className="form-control"  />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Date Of Bith</label>
                            <input type="date" name="DateOfBirth" onChange={handlform} className="form-control"  />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">phone Number</label>
                            <input type="text" name="phoneNumber" onChange={handlform} className="form-control"  />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Email</label>
                            <input type="email" name="email" onChange={handlform} className="form-control"  />
                        </div>
                        <button type="button" className="btn btn-primary" onClick={Physicalkey}>read Physical Key</button>
                        <p id="demo" style={textcolor}>Insert Physical Key</p>
                    </div>
                    <div className="col-6">
                        <div className="mb-2">
                            <label htmlFor="">Username</label>
                            <input type="text" name="username" onChange={handlform} className="form-control" />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Password</label>
                            <input type="password" name="password" onChange={handlform} className="form-control" />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Account Opening date</label>
                            <input type="date" name="Openingdate" onChange={handlform} className="form-control" />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Initial balance</label>
                            <input type="text" name="initialBalance" onChange={handlform} className="form-control" />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="">Address</label>
                            <textarea name="address" id="" onChange={handlform} className="form-control"></textarea>    
                        </div>
                        <button type="submit" className="btn btn-success">Submit</button>
                    </div>
                </div>
               
            </form>
        </div>
    </div>
    </>
}

export default AddCustomer