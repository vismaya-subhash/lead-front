import React, { useState } from 'react'
import './Register.css'
import { useNavigate,useLocation } from 'react-router-dom'
import axios from 'axios'
import { useEffect } from 'react'
import { getActiveTower, tower_details } from './TowerConfig'


const Register = () => {

  // const token=localStorage.getItem("token")

  // ✅ Clear old login/session data when register page loads
  // useEffect(() => {
  //   localStorage.clear();
  //   sessionStorage.clear();
  // }, []);


  const navigate =useNavigate();
  const location=useLocation();
 const [input,SetInput]= useState({
  username: "",
  email: "",
  password: ""
 })
 
 const [users,SetUsers]=useState([])


const PORT = process.env.REACT_APP_BACKEND_PORT;
const BASE_URL = process.env.REACT_APP_BASE_URL;


const activeTowerObj=getActiveTower();
const activeTower=activeTowerObj?.tower



useEffect(() => {
  const activeTowerObj = getActiveTower();
  const activeTower = activeTowerObj?.tower;

  if (activeTowerObj) {
    console.log("active tower available", activeTower);
    const serverUrl = activeTowerObj.server;
    console.log("server url", serverUrl);

    sessionStorage.setItem("serverUrl", serverUrl);
  } else {
    console.log("No active tower found");
  }
}, []);


//  ..get input.....................................

const handleInput =(e) =>{
  const{name,value}=e.target

  SetInput(prev => ({...prev,
      [name]: value}));
}
 
//  const saveUser =(e)=>{
//   e.preventDefault();
//   axios.post(`${serverUrl}/users/create`,{
//      ...input
//     })
//   .then((response)=>{
//      const uvalue=Array.isArray(response.data)? response.data:[response.data]
//      SetUsers(uvalue)
//      console.log("users save successfuly")
//      console.log("User registered in tower successfully");
    //  navigate("/add/employee",{
      // state:{  userData:input}
    //  })
  // })
//   .catch((err)=>{
//       console.log("FULL ERROR:", err);
//   console.log("Status:", err?.response?.status);
//   console.log("Data:", err?.response?.data);
//   console.log("Message:", err.message);
//   })

//  }


  return (
    <div>
      <h1 className='UserregisterLabel'>REGISTER</h1>

    <form className='register-form'>

       {/* <label className='label'>Username</label> 
      <input type='text' name="username" className='input' onChange={handleInput}></input>   */}

      <label className='label'> E-mail</label>
      <input type='text' name="email" className='input'  onChange={handleInput} ></input>

      <label className='label'> Password</label>
      <input type='password' name='password' className='input'  onChange={handleInput}></input> 

     <button id='Userregister' type='button'  onClick={(e) => {
                                                    e.preventDefault();
                                                    navigate("/add/employee/draft")
                                                     // ✅ Save email temporarily
                                                   sessionStorage.setItem("registerEmail", input.email);
                                                   sessionStorage.setItem("registerPassword", input.password);

                                                  }}>Register</button> <br></br> <br></br>
     <label style={{marginLeft:'140px',marginTop:'25px'}}>Already Registered?</label><span
  style={{ cursor: "pointer", color: "blue" }}
  onClick={() => navigate("/login")}
>
  Login
</span>

  



    </form>





    </div>
  )
}

export default Register