import React, { useEffect, useState } from 'react'
import './Address.css'
import axios from 'axios'
import Main from './Main'
import { useNavigate,useLocation } from 'react-router-dom'



const Address = () => {

  const token=sessionStorage.getItem("token")

const navigate=useNavigate();

const [input,SetInput]=useState({})

const location=useLocation();

const bussinessData=location?.state?.bussinessData;
console.log("bussiness data",bussinessData)


/// restore address when come back to addresss pagee.........

useEffect(()=>{
  if (location.state?.addressData) {
    SetInput(location.state.addressData);
  } else {
    // If page refreshed or no state → clear form
    SetInput({});
  }
},[location.state])

/// handle input changeee.............................
const handleAddress =(e)=>{
  const address=({... input,[e.target.name]: e.target.value})
  SetInput(address)
  
}



  return (
    <div>
    <Main/>
    
      <div className='paneladdress'>
      <button id='bussId1' onClick={()=>navigate('/bussinessUnit',{
                                             state:{

                                              bussinessData:bussinessData,
                                              addressData:input
                                             } 
                                             })}>BussinessUnit</button>
       <button id='addressIdBuss' onClick={()=>{navigate('/addressCreate')}}>Address</button>
    </div>
          
    <form className='addressForm'>
      <h2>Address</h2>
      

      
        <label className='names-address-buss'>Door Number</label>
        <input className='input-address-buss' name='doorNumber'onChange={handleAddress} value={input.doorNumber ||""}></input> <br></br>

        <label className='names-address-buss'>Building Name</label>
        <input className='input-address-buss' name='buildingName' onChange={handleAddress} value={input.buildingName || "" }></input> <br></br>

        <label className='names-address-buss'>Street</label>
        <input className='input-address-buss' name='street' onChange={handleAddress} value={input.street || "" }></input> <br></br>

        <label className='names-address-buss'>Locality</label>
        <input className='input-address-buss' name='locality' onChange={handleAddress} value={input.locality || "" }></input> <br></br>

        <label className='names-address-buss'>Area</label>
        <input className='input-address-buss' name='area' onChange={handleAddress} value={input.area || "" }></input> <br></br>

        <label className='names-address-buss'>City</label>
        <input className='input-address-buss' name='city' onChange={handleAddress} value={input.city || ""}></input> <br></br>

        <label className='names-address-buss'>State</label>
        <input className='input-address-buss' name='state' onChange={handleAddress} value={input.state || ""}></input> <br></br>

        <label className='names-address-buss'>Country</label>
        <input className='input-address-buss' name='country' onChange={handleAddress} value={input.country || ""}></input> <br></br>

        <label className='names-address-buss'>Zip-Code</label>
        <input className='input-address-buss' name='zipCode' onChange={handleAddress} value={input.zipCode || ""}></input> <br></br>



    </form>




    </div>
  )
}

export default Address