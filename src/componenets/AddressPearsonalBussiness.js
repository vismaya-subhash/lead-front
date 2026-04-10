import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import { useNavigate,useLocation  } from 'react-router-dom';
import './AddressPersonal.css'
import LeadDashNav from './LeadDashNav';
const AddressPearsonalBussiness = () => {

    
     const token=localStorage.getItem("token")
    
    const navigate=useNavigate();
    const location=useLocation();
    const [input,SetInput]=useState({})
    
    const employeeId = location.state?.employeeId;
    console.log("Employee ID:", employeeId);
    
    //  show address data........
    
    // useEffect(()=>{
    // const saveda=sessionStorage.getItem("addressData")
    // if(saveda){
    //   try {
    //     SetInput(JSON.parse(saveda))
    //   } catch (error) {
    //     console.log("invalid local storage addres data")
    //     sessionStorage.removeItem("addressData")
    //   }
    // }
    
    // },[])
    
    
    // Restore Address If Coming Back..................
    
    useEffect(()=>{
      if(location.state?.addressData){
        SetInput(location.state.addressData)
      }
    },[location.state])
    
    const handleAddress =(e)=>{
      const address=({... input,[e.target.name]: e.target.value})
      SetInput(address)
      // sessionStorage.setItem("addressData",JSON.stringify(address))
    }
    
    
  return (
    <div>

         <LeadDashNav/>

 {/* <h1>Add Employeee</h1> */}

 <div className='paneladdress'>
      <button id='empId' onClick={()=>{navigate('/employee/bussiness', {
                                                state: {
                                                  employeeData: location.state?.employeeData,
                                                  addressData: input,
                                                  employeeId: location.state?.employeeId
                                                   } 
                                                }
                                              )}}>Employee</button>
       <button id='addressId1Employee' onClick={()=>{navigate('',{
                                                  state:{
                                                    employeeData:location.state?.employeeData,
                                                    addressData:input
                                                  }
       })}}>Address</button>
    </div>
          
    <form className='addressForm'>
      <h2>Address</h2>
      

      
        <label className='names-address-employee'>Door Number</label>
        <input className='input-address-employee' name='doorNumber'onChange={handleAddress} value={input.doorNumber || ""}></input> <br></br>

        <label className='names-address-employee'>Building Name</label>
        <input className='input-address-employee' name='buildingName' onChange={handleAddress} value={input.buildingName || ""}></input> <br></br>

        <label className='names-address-employee'>Street</label>
        <input className='input-address-employee' name='street' onChange={handleAddress} value={input.street || ""}></input> <br></br>

        <label className='names-address-employee'>Locality</label>
        <input className='input-address-employee' name='locality' onChange={handleAddress} value={input.locality || ""}></input> <br></br>

        <label className='names-address-employee'>Area</label>
        <input className='input-address-employee' name='area' onChange={handleAddress} value={input.area || ""}></input> <br></br>

        <label className='names-address-employee'>City</label>
        <input className='input-address-employee' name='city' onChange={handleAddress} value={input.city || ""}></input> <br></br>

        <label className='names-address-employee'>State</label>
        <input className='input-address-employee' name='state' onChange={handleAddress} value={input.state || ""}></input> <br></br>

        <label className='names-address-employee'>Country</label>
        <input className='input-address-employee' name='country' onChange={handleAddress} value={input.country || ""}></input> <br></br>

        <label className='names-address-employee'>Zip-Code</label>
        <input className='input-address-employee' name='zipCode' onChange={handleAddress} value={input.zipCode || ""}></input> <br></br>



    </form>




    </div>
  )
}

export default AddressPearsonalBussiness