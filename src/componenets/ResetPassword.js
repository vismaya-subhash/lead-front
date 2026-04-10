import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { tower_details,getActiveTower } from './TowerConfig'
import './ResetPassword.css'
import { FaEye, FaEyeSlash } from "react-icons/fa";

const ResetPassword = () => {

    const [password, setPassword] = useState("");
      const [confirmPassword, setConfirmPassword] = useState("");
      const[showPassword,setShowPassword]=useState(false)

  // 🔥 get token from URL
  const token = new URLSearchParams(window.location.search).get("token");


  const handleReset = async () => {
    try {

            if (!token) {
        toast.error("Invalid or missing token");
        return;
      }

      if (!password || !confirmPassword) {
        toast.warning("Enter password");
        return;
      }

      if (password !== confirmPassword) {
        toast.warning("Passwords do not match");
        return;
      }

      const activeTowerObj = getActiveTower();

      if (!activeTowerObj) {
        toast.warning("Tower not selected");
        return;
      }

      const serverUrl = activeTowerObj.server;

      await axios.post(`${serverUrl}/reset-password`, {
        token,
        newPassword: password
      });

      toast.success("Password updated successfully");

    } catch (err) {
      toast.error(err.response?.data || "Error");
    }
  };
  
  return (
   <div className="forDiv">
    <div className="forgot-form">

      <h3>Reset Password</h3>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter new password"
        className="forgot-input"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
       <button type='button' id='passwordShownReset1' onClick={()=>{setShowPassword(!showPassword)}}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Confirm password"
        className="forgot-input"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
      />
       <button type='button' id='passwordShownReset2' onClick={()=>{setShowPassword(!showPassword)}}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>

      <button onClick={handleReset} id="forgot-id">
        Reset Password
      </button>
      

    </div>
    </div>
  )
}

export default ResetPassword