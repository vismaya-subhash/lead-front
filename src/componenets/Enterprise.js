import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate, useLocation  } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import Main from './Main';
import useFormNavigation from '../hooks/useFormNavigation';

import "./Enterprise.css"

const Enterprise = () => {


  
const navigate=useNavigate();
const location = useLocation();

  const token = sessionStorage.getItem("token");
  if (token) {
  const decoded = jwtDecode(token);
  console.log("Logged in user:", decoded.sub);
   }


const serverUrl = sessionStorage.getItem("serverUrl");

const {containerRef,handleKeyDown}=useFormNavigation();

console.log("base url for enterprise",serverUrl)

  const[enterprise,SetEnterprise]=useState(null)


  const initialEnterprise = {
  name: "",
  description: "",
  industry: "",
  contactEmail: "",
  isdCode: "",
  contactPhone: "",
  active: ""
};


  const [input,SetInput]=useState(initialEnterprise)
  const [isdvalue,SetIsdvalue]=useState([]) 
  const [activeInp,SetActiveInp]=useState([])
  const [addressInp,SetAddressInp]=useState({})

  const [createEnterprise,setCreateEnterprise]=useState(false)



  const[errors,setErrors]=useState({
    name:false,
    description:false,
    industry:false,
    contactEmail:false,
    isdCode:false,
    contactPhone:false
  
  })
  
// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;


// fetch isd api.................................................................

useEffect(()=>{

    if (!serverUrl || !token) {
    console.log("Waiting for serverUrl or token...");
    return;
  }

  axios.get(`${serverUrl}/master/code?name=isd/values`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
        const values=Array.isArray(response.data)? response.data: response.data.codeValues || [] 
        SetIsdvalue(values)
        // alert("isd value get")
  })
  .catch((err)=>{
    // console.log("error in isd fetching:",err?.response?.data)
    console.log("FULL ERROR:", err);
  console.log("ERROR MESSAGE:", err.message);
  console.log("ERROR RESPONSE:", err.response);
    toast.error("error in ids fetching")
  })
},[serverUrl,token])




//...........  is active api fetching.............................................

useEffect(()=>{

    if (!serverUrl || !token) {
    console.log("Waiting for serverUrl or token...");
    return;
  }


  axios.get(`${serverUrl}/master/code?name=isactive/values`,{
    headers:{
      Authorization: `Bearer ${token}`
    }   
  })
  .then((response)=>{
      const values=Array.isArray(response.data)? response.data: response.data.codeValues|| []
      SetActiveInp(values)
      
     })

     .catch((err)=>{
      //  console.log("error in active getting",err?.response?.data)
          console.log("FULL ERROR:", err);
      console.log("ERROR MESSAGE:", err.message);
      console.log("ERROR RESPONSE:", err.response);
       toast.error("error in active getting")
     })
},[serverUrl,token])




// input change........................................................

const handleInput= (e)=>{
 let value = e.target.value;
  if (e.target.name === "active") {
    value = value === "true";  // converts string "true"/"false" to boolean
  }
 
  const updatedInput = { ...input, [e.target.name]: value };
    SetInput(updatedInput);
    console.log(updatedInput)
    // localStorage.setItem("enterprisedata", JSON.stringify(updatedInput)); // ✅ Save latest input
};


useEffect(() => {
  if (location.state?.enterpriseData) {
    SetInput(location.state.enterpriseData);
  }

  if (location.state?.addressData) {
    SetAddressInp(location.state.addressData);
  }
  // 🔥 Clear router state after using it
  window.history.replaceState({}, document.title);
  console.log("Enterprise received address:", location.state?.addressData);
}, []);

// useEffect(() => {
//   const saved = localStorage.getItem("enterprisedata");
//   if (saved) {
//     try {
//       SetInput(JSON.parse(saved));
//     } catch (err) {
//       console.error("Invalid localStorage data — clearing it:", err);
//       localStorage.removeItem("enterprisedata");
//     }
//   }
// }, []);



///.................validate..................................


const validate = () => {


  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[0-9]{7,15}$/; // only digits, 7–15 length

  const newError = {
    name: !input.name || input.name.trim() === "",
    description: !input.description || input.description.trim() === "",
    industry: !input.industry || input.industry.trim() === "",
    
    contactEmail:
      !input.contactEmail
        ? "required"
        : !emailRegex.test(input.contactEmail)
        ? "invalid"
        : false,

    isdCode: !input.isdCode || input.isdCode.trim() === "",
  
    contactPhone:
      !input.contactPhone
        ? "required"
        : !phoneRegex.test(input.contactPhone)
        ? "invalid"
        : false
  };

  setErrors(newError);

  return !Object.values(newError).some(value => value);
};





// .........save the enterprise and addresss if provided................................


const saveEnterprise = async(e)=>{
 e.preventDefault();
  if(!validate()) return;
  try {
    
    let enterpriseResponse;

     try {
      const existResponse = await axios.get(
        `${serverUrl}/enterprises/check`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      enterpriseResponse = existResponse;
      console.log("enterprise already exists",enterpriseResponse) 
      toast.warning("enterprise already exist,only one enterprise can create")
      if(enterpriseResponse){
        return;
      }
      
      // If this succeeds → enterprise already exists
      // alert("Enterprise already exists. Cannot create another.");
      

    } catch (err) {

      // If 404 → enterprise does NOT exist → safe to create
      if (err.response && err.response.status === 404) {

        enterpriseResponse = await axios.post(
          `${serverUrl}/enterprises`,
          input,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );

        toast.success("Enterprise created successfully");

      } else {
        throw err; // real error
      }
    }
    // const saveEnterprise=JSON.parse(localStorage.getItem("enterprisedata"))

    
    // const addressData=JSON.parse(localStorage.getItem("addressData"))
     const addressData = addressInp;

    // if(!addressData){
    //   if(window.confirm("are need to add address")){
    //     navigate("/address/enterprise")
    //     return;
    //   }
    // }


   if (!addressData || Object.keys(addressData).length === 0) {
      if (window.confirm("Do you need to add address?")) {
        navigate("/address/enterprise", {
          state: { enterpriseData: input }
        });
       return;
    }
  }

    let addressResponse=null;
   if (addressData && Object.keys(addressData).length > 0) {

      console.log("addres found",addressData)
          
       addressResponse=await axios.post(`${serverUrl}/addresses`,addressData,{
           headers:{
            Authorization: `Bearer ${token}`
           }
         })
         toast.success("address data saved")
        console.log("address data inserted sucessfully")
    }

    else{
      console.log("address not found")
    }

    
    if(addressResponse){
      const eid=enterpriseResponse.data.eid;
      const aid=addressResponse.data.id;

      console.log("enterpriseId",eid)
      console.log("address id",aid)

  

      if(!aid || !eid){
        console.log("missing ids for link",eid,aid)
         }

        const linkAddress = {
                "addressId":aid,
                "entity":"Enterprise",
                "entityId":eid
          }
       
         axios.put(`${serverUrl}/addresses/link`,linkAddress,{
                headers:{
                  Authorization: `Bearer ${token}`
                }
              })
              console.log("address linked successfully")
              toast.success("address linked sucessfully")
      
              // localStorage.clear("enterprisedata")
              // localStorage.removeItem("addressData")
              
              

   
   
      }

      // localStorage.removeItem("enterprisedata")
              // localStorage.removeItem("addressData")
      setTimeout(()=>{
        navigate("/bussiness/tail")
      },800)

  } catch (error) {
     toast.error("Error in saving — see console");
    console.log("Full error:", error);
    console.log("Response data:", error?.response?.data);
    console.log("Status:", error?.response?.status);
  }
          SetInput(initialEnterprise);
       SetAddressInp({});
}

// // <--- ADD THIS EFFECT TO CLEAR FORM ON REFRESH
//   useEffect(() => {
//     // localStorage.removeItem("enterprisedata"); // clear saved form data
//     SetInput({}); // reset form state
//   }, []);

  return (
<div ref={containerRef} onKeyDown={handleKeyDown}>
 <Main/>
    
  <div className='display-main'>

    <div className='Epanel'>
      <button id='enterprisesId' >Enterprise</button>
      <button id='addresIdOfEnterprise' onClick={() =>
         navigate('/address/enterprise', {
          state: { enterpriseData: input ,
                 addressData: addressInp
          }
         })
       }>Address</button>
    </div> <br></br>


    <div className='bussinessForm'>
    
      <form className='enterpriseFrom'>

         

        {/* <label className='name-enterprise'>Enterprise</label> */}
        {errors.name && <p className='error-texts-e'>Enterprise required</p>}
        <input className={`input-enterprise ${errors.name? "error-borders-e":""}`} placeholder='Enterprise' name='name' onChange={handleInput} value={input.name || ""}></input> <br></br>

        {/* <label className='name-enterprise'>Description</label> */}
         {errors.description &&<p className='error-texts-e'>Description required</p>}
        <input className={`input-enterprise ${errors.description? "error-borders-e":""}`} placeholder='Description' name='description' onChange={handleInput} value={input.description || ""}></input> <br></br>

        {/* <label className='name-enterprise'>Industry</label> */}
         {errors.industry && <p className='error-texts-e'>Industry required</p>}
        <input className={`input-enterprise ${errors.industry? "error-borders-e":""}`} placeholder='Industry' name='industry' onChange={handleInput} value={input.industry || ""}></input> <br></br>

        {/* <label className='name-enterprise'>Contact-Email</label> */}
      
         {errors.contactEmail === "required" && ( <p className='error-texts-e'>Email required</p>)}

         {errors.contactEmail === "invalid" && ( <p className='error-texts-e'>Invalid email format</p>)}
        <input className={`input-enterprise ${errors.contactEmail? "error-borders-e":""}`} placeholder='contact-Email' name='contactEmail' onChange={handleInput} value={input.contactEmail || ""}></input> <br></br>


            {errors.isdCode &&<p className='error-texts-e'>ISD Code required</p>}  
            {
              isdvalue && (
                <div>
                  {/* <label className='name-enterprise'>ISD-Code</label> */}

                  <select name="isdCode"  onChange={handleInput} value={input.isdCode || ""}  className={`input-enterprise ${errors.isdCode? "error-borders-e":""}`}>
                    <option value="">-- Select ISD Code --</option>
                    {isdvalue.map((d)=>(
                      <option key={d.id} value={d.storeValue}  className={`input-enterprise ${errors.isdCode? "error-borders-e":""}`}>
                        {d.codeValue}</option>
                    ))}
                  </select>
                </div>
              ) 
            }

        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        {/* <label className='name-enterprise'>Contact Number</label> */}
        {errors.contactPhone === "required" && ( <p className='error-texts-e'>Phone required</p>)}

        {errors.contactPhone === "invalid" && (<p className='error-texts-e'>Invalid phone number</p>)}
        <input className={`input-enterprise ${errors.contactPhone? "error-borders-e":""}`} placeholder='Contact-Number' name='contactPhone' onChange={handleInput} value={input.contactPhone || ""}></input> <br></br>


   
   
        <button type="button" onClick={saveEnterprise} id='save'>Save</button>
         <button onClick={()=>navigate('/enterprise/review')} id='review'>Review</button>

      </form>


    </div>
    

  </div>


</div>
  )
}

export default Enterprise