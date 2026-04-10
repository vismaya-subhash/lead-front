import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import './ChangePassword.css'
import { FaEye, FaEyeSlash } from "react-icons/fa";

const ChangePassword = () => {


    const [data, setData] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const token = sessionStorage.getItem("token");
  const serverUrl = sessionStorage.getItem("serverUrl");

  const[showOPassword,setShowOPassword]=useState(false)
  const[showNPassword,setShowNPassword]=useState(false)
    const[showCPassword,setShowCPassword]=useState(false)
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (data.newPassword !== data.confirmPassword) {
      toast.warning("Passwords do not match");
      return;
    }

    try {
      await axios.post(
        `${serverUrl}/change-password`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Password changed successfully");

    } catch (err) {
      console.log(err);
      toast.error("Error changing password");
    }
  };

  return (
     <div className="change-container">
    <div className="change-box">
      <h2 className="change-title">Change Password</h2>

      <form onSubmit={handleSubmit}>
        <input  type={showOPassword ? "text" : "password"}  className="change-input"  name="oldPassword"  placeholder="Old Password"   onChange={handleChange}    />
         <button type='button' id='passwordShownOld' onClick={()=>{setShowOPassword(!showOPassword)}}>{showOPassword ? <FaEyeSlash /> : <FaEye />}</button>

        <input type={showNPassword ? "text" : "password"}  className="change-input"        name="newPassword"     placeholder="New Password"  onChange={handleChange}     />
         <button type='button' id='passwordShownNew' onClick={()=>{setShowNPassword(!showNPassword)}}>{showNPassword ? <FaEyeSlash /> : <FaEye />}</button>

        <input  type={showCPassword ? "text" : "password"}  className="change-input"    name="confirmPassword"  placeholder="Confirm Password"  onChange={handleChange} />
         <button type='button' id='passwordShownCon' onClick={()=>{setShowCPassword(!showCPassword)}}>{showCPassword ? <FaEyeSlash /> : <FaEye />}</button>

        <button className="change-btn" type="submit">
          Change Password
        </button>
      </form>
    </div>
  </div>

  
  )
}

export default ChangePassword