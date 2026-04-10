import React from 'react'
import  { useState,useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import './ContactAddress.css'
import LeadDashNav from '../LeadDashNav';
import { useLocation } from "react-router-dom";
import useFormNavigation from '../../hooks/useFormNavigation'


const ContactAddress = () => {


 const token=sessionStorage.getItem("token")

 const {containerRef,handleKeyDown}=useFormNavigation();

const navigate=useNavigate();

const [input,SetInput]=useState({})
const location = useLocation();

const contactData = location?.state?.contactData;
const buid = location?.state?.buid;

//  show address data........
useEffect(() => {
  if (location?.state?.addressData) {
    SetInput(location.state.addressData);
  }

window.history.replaceState({},document.title)

}, [location]);


const handleAddress = (e) => {
  const { name, value } = e.target;

  SetInput(prev => ({
    ...prev,
    [name]: value
  }));
  console.log('address data',value)
};

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown}>
        <LeadDashNav/>   

 {/* <h1 className='address'>Address Form</h1> */}

  <div className='paneladdress'>
      <button id='CustomerContactBtn' onClick={()=>{navigate('/contact',{
                                        state:{
                                          contactData: contactData,
                                          addressData: input,
                                          buid: buid
                                        }
                                      })}}>Customer</button>
      <button id='addressContactBtn'>Address</button>
  </div>
          
    <form className='addressForm'>
      <h2>Address</h2>
      

      
        <label className='names-address-contact'>Door Number</label>
        <input className='input-address-contact' name='doorNumber'onChange={handleAddress} value={input.doorNumber || ""}></input> <br></br>

        <label className='names-address-contact'>Building Name</label>
        <input className='input-address-contact' name='buildingName' onChange={handleAddress} value={input.buildingName || ""}></input> <br></br>

        <label className='names-address-contact'>Street</label>
        <input className='input-address-contact' name='street' onChange={handleAddress} value={input.street || ""}></input> <br></br>

        <label className='names-address-contact'>Locality</label>
        <input className='input-address-contact' name='locality' onChange={handleAddress} value={input.locality || ""}></input> <br></br>

        <label className='names-address-contact'>Area</label>
        <input className='input-address-contact' name='area' onChange={handleAddress} value={input.area || ""}></input> <br></br>

        <label className='names-address-contact'>City</label>
        <input className='input-address-contact' name='city' onChange={handleAddress} value={input.city || ""}></input> <br></br>

        <label className='names-address-contact'>State</label>
        <input className='input-address-contact' name='state' onChange={handleAddress} value={input.state || ""}></input> <br></br>

        <label className='names-address-contact'>Country</label>
        <input className='input-address-contact' name='country' onChange={handleAddress} value={input.country || ""}></input> <br></br>

        <label className='names-address-contact'>Zip-Code</label>
        <input className='input-address-contact' name='zipCode' onChange={handleAddress} value={input.zipCode || ""}></input> <br></br>



    </form>


    </div>
  )
}

export default ContactAddress