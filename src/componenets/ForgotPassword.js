import React from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useState } from 'react'
import './ForgotPassword.css'
import { tower_details,getActiveTower } from './TowerConfig'
import useFormNavigation from '../hooks/useFormNavigation'

const ForgotPassword = () => {

  const[email,setEmail]=useState("")

const token=sessionStorage.getItem("token");

  
const handleSubmit = async () => {
    try {

      if (!email) {
         toast.warning("Please enter email");
       return;
       }


           const activeTowerObj = getActiveTower();
      
            if (!activeTowerObj) {
              toast.warning("Tower not selected");
              return;
            }
      
            const serverUrl = activeTowerObj.server;
      
     const response= await axios.post(`${serverUrl}/forgot-password`,
       { email,
        frontendUrl: window.location.origin
        }
      );
      toast.success("Reset link sent to your email");
    } catch (err) {
      toast.error(err.response?.data || "Error");
    }
  };
  
  return (
    <div>

    <div className="forDiv">

      <div className="forgot-form">

        <h3 style={{ textAlign: "center", marginBottom: "20px" }}>
          Forgot Password
        </h3>

        <p style={{ textAlign: "center", fontSize: "14px", color: "gray" }}>
          Enter your email to receive a reset link
        </p>

        {/* <label className="login-label">Email</label> */}

        <input
          type="email"
          placeholder="Enter your email"
          className="forgot-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          style={{ marginTop: "20px" }}
          id="forgot-id"
        >
          Send Reset Link
        </button>

      </div>

    </div>
     


    </div>
  )
}

export default ForgotPassword