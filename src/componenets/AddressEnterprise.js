import React from 'react'
import { useNavigate,useLocation} from 'react-router-dom';
import Main from './Main';
import './AddressEnterprise.css'
import { useState,useEffect } from 'react';

const AddressEnterprise = () => {


 const token=localStorage.getItem("token")

const navigate=useNavigate();
const location=useLocation();

const initialAddress = {
  doorNumber: "",
  buildingName: "",
  street: "",
  locality: "",
  area: "",
  city: "",
  state: "",
  country: "",
  zipCode: ""
};

const [input,SetInput]=useState(initialAddress)

//  show address data........

// useEffect(()=>{
// const saveda=localStorage.getItem("addressData")
// if(saveda){
//   try {
//     SetInput(JSON.parse(saveda))
//   } catch (error) {
//     console.log("invalid local storage addres data")
//     localStorage.removeItem("addressData")
//   }
// }

// },[])


useEffect(() => {
  if (location.state?.addressData) {
    SetInput(location.state.addressData);
  }
}, [location.state]);




const handleAddress =(e)=>{
  const address=({... input,[e.target.name]: e.target.value})
  SetInput(address)
  // localStorage.setItem("addressData",JSON.stringify(address))
}

  return (
    <div>

     <Main/>
    
      <div className='paneladdress'>
      <button
    id='entId'
    onClick={() =>
      navigate('/enterprise', {
        state: {
          addressData: input,
          enterpriseData: location.state?.enterpriseData
        }
      })
    }
  >
    Enterprise
  </button>
       <button id='addressIdEnterprise'  onClick={() =>
    navigate('/enterprise', {
      state: {
        addressData: input,
        enterpriseData: location.state?.enterpriseData
      }
    })
  }>Address</button>
    </div>
          
    <form className='addressForm'>
      <h2>Address</h2>
      

      
        <label className='names-address-enterprise'>Door Number</label>
        <input className='input-address-enterprise' name='doorNumber'onChange={handleAddress} value={input.doorNumber || ""}></input> <br></br>

        <label className='names-address-enterprise'>Building Name</label>
        <input className='input-address-enterprise' name='buildingName' onChange={handleAddress} value={input.buildingName || ""}></input> <br></br>

        <label className='names-address-enterprise'>Street</label>
        <input className='input-address-enterprise' name='street' onChange={handleAddress} value={input.street || ""}></input> <br></br>

        <label className='names-address-enterprise'>Locality</label>
        <input className='input-address-enterprise' name='locality' onChange={handleAddress} value={input.locality || ""}></input> <br></br>

        <label className='names-address-enterprise'>Area</label>
        <input className='input-address-enterprise' name='area' onChange={handleAddress} value={input.area || ""}></input> <br></br>

        <label className='names-address-enterprise'>City</label>
        <input className='input-address-enterprise' name='city' onChange={handleAddress} value={input.city || ""}></input> <br></br>

        <label className='names-address-enterprise'>State</label>
        <input className='input-address-enterprise' name='state' onChange={handleAddress} value={input.state || ""}></input> <br></br>

        <label className='names-address-enterprise'>Country</label>
        <input className='input-address-enterprise' name='country' onChange={handleAddress} value={input.country || ""}></input> <br></br>

        <label className='names-address-enterprise'>Zip-Code</label>
        <input className='input-address-enterprise' name='zipCode' onChange={handleAddress} value={input.zipCode || ""}></input> <br></br>



    </form>







    </div>
  )
}

export default AddressEnterprise