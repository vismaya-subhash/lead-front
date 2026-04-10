import React from 'react'
import axios from 'axios';
import { useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveTower } from './TowerConfig';

import './CustomerRegistration.css'

const CustomerRegistration = () => {


const token=localStorage.getItem("token")

  const navigate =useNavigate();
 const [input,SetInput]= useState({
  username: "",
  email: "",
  password: ""
 })
 const [users,SetUsers]=useState([])

const activeTowerObj=getActiveTower();
const activeTower=activeTowerObj?.tower

const[errors,setErrors]=useState("")

if (activeTowerObj) {
  console.log("active tower available", activeTower);
} else {
  console.log("No active tower found");
}

// console.log("active tower avilable",activeTower)
// const BASE_URL=activeTower?.server;
const PORT = process.env.REACT_APP_BACKEND_PORT;
const BASE_URL = process.env.REACT_APP_BASE_URL;





//  ..get input.....................................

const handleInput =(e) =>{
  const{name,value}=e.target

  SetInput({...input,[name]:value})
}


//........................................................................................


const validateForm = () => {
  let temp = {};

  

  if (!input.username.trim()) temp.username = " Name is required";
  

  if (!input.password) temp.password = "Password is required";

  

  if (!input.email) temp.email = "ISD code is required";
 
  

  

  // if (!input.experience) {
  //   temp.experience = "Experience is required";
  // } 

  setErrors(temp);

  return Object.keys(temp).length === 0;
};





// register usersss.......................................................

 const saveUser = async (e) => {
  e.preventDefault();
  if(!validateForm()) return;

  try {

    // 1️⃣ Create user in your backend
    await axios.post(`${BASE_URL}/users/create`,  {
     ...input,
     tower: activeTower  // ✅ include tower inside body
    },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    console.log("User created in backend");

    // 2️⃣ Register user in Cloudflare tower registry
    // await axios.post(
    //   "https://new.sudmun.workers.dev/user",
    //   {
    //     userID: input.email,   // 🔥 must match backend login field
    //     tower: activeTower          // your new_client_tower
    //   },
    //   {
    //     auth: {
    //       username: "admin",
    //       password: "password"
    //     }
    //   }
    // );

    console.log("User registered in tower successfully");

    navigate("/lead/dashboard");

  } catch (err) {
    console.log("Error in user creation:", err?.response?.data);
  }
};

  return (
    <div>

       <h1 className='CRregister'>Customer Register</h1>

    <form className='CRregister-form'>

      <label className='CRlabel'>Username</label>  
       {errors.username &&<p className='error-contact-CR'>{errors.username}</p>}
      <input type='text' name="username" className='CRinput' onChange={handleInput}></input> 
     
      

      <label className='CRlabel'> E-mail</label> 
      {errors.email &&<p className='error-contact-CR'>{errors.email}</p>}
      <input type='text' name="email" className='CRinput' onChange={handleInput}></input>
       
     

      <label className='CRlabel'> Password</label> 
      
      {errors.password &&<p className='error-contact-CR'>{errors.password}</p>}
      <input type='password' name='password' className='CRinput' onChange={handleInput}></input> 
      

     <button id='register' onClick={saveUser}>Register</button> <br></br> <br></br>
     <label style={{marginLeft:'140px',marginTop:'25px'}}>Alredy Registered?</label><a href='/'>Login</a>

  



    </form>


    </div>
  )
}

export default CustomerRegistration