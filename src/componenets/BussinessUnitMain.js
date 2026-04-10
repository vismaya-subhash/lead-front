import axios from 'axios'
import { toast } from "react-toastify";
import React, { useState,useEffect } from 'react'
import { jwtDecode } from "jwt-decode";
import './BussinessUnitMain.css'
import Main from './Main';
import { useLinkClickHandler, useNavigate } from 'react-router-dom';
import Address from './Address';
import { jsx } from 'react/jsx-runtime';
import { useLocation } from 'react-router-dom';
import useFormNavigation from '../hooks/useFormNavigation';

const BussinessUnitMain = () => {
   

const navigate=useNavigate();

  const token = sessionStorage.getItem("token");
  if (token) {
  const decoded = jwtDecode(token);
  console.log("Logged in user:", decoded.sub);
   }

console.log("Server URL from storage:", sessionStorage.getItem("serverUrl"));
// const serverUrl=localStorage.getItem("serverUrl")
console.log("Token:", sessionStorage.getItem("token"));




  const[enterprise,SetEnterprise]=useState(null)
  const[currentEnterprise,setCurrentEnterprise]=useState("")
  const [input,SetInput]=useState({})
  const [isdvalue,SetIsdvalue]=useState(null) 

  const [addressInp,SetAddressInp]=useState({})


// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl = sessionStorage.getItem("serverUrl");
const{conatinerRef,handleKeyDown}=useFormNavigation();
console.log("server url in bussiness unit creation",serverUrl)

const location=useLocation();

const addressData=location?.state?.addressData;
console.log("address from address field",addressData)


// rstoring data from address and bussiness input......

useEffect(()=>{
  if(location?.state?.bussinessData){
    SetInput(location?.state?.bussinessData)
  }
   if(location?.state?.addressData){
    SetAddressInp(location?.state?.addressData)
  }
 window.history.replaceState({}, document.title);
},[location?.state])

const[errors,setErrors]=useState({
  name:false,
  description:false,
  industry:false,
  contactEmail:false,
  isdCode:false,
  contactPhone:false
})


// fetch isd api.................................................................

console.log("Calling ISD API at:", `${serverUrl}/master/code?name=isd/values`);

useEffect(()=>{
  if(!serverUrl) return;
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
    console.log("error in isd fetching:",err?.response?.data)
    toast.error("error in ids fetching")
  })
},[serverUrl])



//...........  is active api fetching.............................................



// ......enterprise fetching.......................................................

  useEffect(()=>{
if(!serverUrl) return;

    axios.get(`${serverUrl}/enterprises`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response)=>{
     
         SetEnterprise(response.data)
         localStorage.setItem("enterprisedata",JSON.stringify(response.data))
        //  alert("data get")
    })
    .catch((error)=>{
        console.log("errror-",error?.response?.data)
        toast.error("error in save")
    })
  },[serverUrl])



useEffect(() => {
  if (!serverUrl || !token) return;

  axios.get(`${serverUrl}/enterprises`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  .then((response) => {
    console.log("Enterprise API response:", response.data);

    const data = Array.isArray(response.data)
      ? response.data
      : [response.data];

    SetEnterprise(data);
  })
  .catch((error) => {
    console.log("Error fetching enterprises:", error?.response?.data);
  });

}, [serverUrl, token]);




useEffect(()=>{
  console.log("enterprises",enterprise)
},[enterprise])



// input change........................................................

const handleInput= (e)=>{
 let value = e.target.value;
  if (e.target.name === "active") {
    value = value === "true";  // converts string "true"/"false" to boolean
  }
 
  const updatedInput = { ...input, [e.target.name]: value };
    SetInput(updatedInput);
    console.log(updatedInput)
   
};



// useEffect(() => {

//   if(!serverUrl) return;
//   const saved = localStorage.getItem("bussinessData");
//   if (saved) {
//     try {
//       SetInput(JSON.parse(saved));
//     } catch (err) {
//       console.error("Invalid localStorage data — clearing it:", err);
//       localStorage.removeItem("bussinessData");
//     }
//   }
// }, [serverUrl]);


// const handleInput = (e) => {
//   setInput({ ...input, [e.target.name]: e.target.value });   same logic
// };


///.................validate..................................


const validate = () => {

  const newError = {
    name: !input.name || input.name.trim() === "",
    description: !input.description || input.description.trim() === "",
    industry: !input.industry || input.industry.trim() === "",
    contactEmail: !input.contactEmail || input.contactEmail.trim() === "",
    isdCode: !input.isdCode || input.isdCode.trim() === "",
    contactPhone: !input.contactPhone || input.contactPhone.trim() === ""
  };

  setErrors(newError);

  return !Object.values(newError).some(value => value === true);
};






//....................  saving bussiness unit and adressss...........................................


const saveData= async (e)=>{
  e.preventDefault();
 if(!validate()) return;


  try {
    

  const eid = enterprise[0]?.eid; // ✅ pick the first enterprise id

  console.log("enterprise- eid", eid);

 // save bussiness unittt............................
 
  
        let bussinessResponse;

        if (input?.buid) {
          console.log("Business unit already exists:", input.buid);
          bussinessResponse = { data: input };
        } else {

          bussinessResponse = await axios.post(
            `${serverUrl}/enterprises/${eid}/bussinessunits`,
            input,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          SetInput(bussinessResponse.data);   // ⭐ important
          toast.success("Business Unit created successfully");

        }


        //   adresss saveeee...........................

       const addressData =addressInp;


          if (!addressData || Object.keys(addressData).length === 0) {
            if (window.confirm("Do you need to add address?")) {
              navigate("/address/bussinessunit", {
                state: {
                  bussinessData: bussinessResponse.data
                }
              });
            return;
          }
        }


        let addressResponse=null;

            if(addressData && Object.keys(addressInp).length>0){

              console.log("addres found",addressData)

              addressResponse =  await axios.post(`${serverUrl}/addresses`,addressData,{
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

            
            
              // const eid=enterprise[0]?.id
     
        if(addressResponse){


              const buid=bussinessResponse.data.buid;
              const aid=addressResponse.data.id;  
              console.log("bussiesId",buid);
              console.log("addressId",aid);

              if(!buid || !aid){
                console.log("missing ids for link",buid,aid)
              }

              const linkAddress = {
                "addressId":aid,
                "entity":"BussinessUnit",
                "entityId":buid
              }

              await axios.put(`${serverUrl}/addresses/link`,linkAddress,{
                headers:{
                  Authorization: `Bearer ${token}`
                }
              })
              console.log("address linked successfully")
              toast.success("address linked sucessfully")


            }


     
 
       console.log("Cleared BU and address data from localStorage and form");
       navigate("/lead/dashboard")
 

   } catch (error) {
  
    toast.error("Error in saving — see console");
    console.log("Full error:", error);
    console.log("Response data:", error?.response?.data);
    console.log("Status:", error?.response?.status);
   }
      // const eid=enterprise.id
            SetInput({});
       SetAddressInp({});
}; 





  return (

    <div className='container' ref={conatinerRef} onKeyDown={handleKeyDown}>
    <Main/>
     
   

<div className='display-main'>

    <div className='panel'>
      <button id='bussinesId' >BussinessUnit</button>
       <button id='addresIdOfBussiness' onClick={()=>navigate('/address/bussinessunit',{
                                                        state:{
                                                          bussinessData:input,
                                                          addressData:addressInp
                                                        }
                                                      })}>Address</button>
    </div> <br></br>


    <div className='bussinessForm'>
    
      <form className='bussinessFrom'>

          {/* <h2> Bussiness Unit</h2> */}

     { enterprise && enterprise.length > 0 ?  (
        <div>
          {enterprise.map((ent) => (
          <label key={ent.id}  className='enterprise-name'>
            Enterprise:{ent.name}
          </label>
        ))}
      </div>
   ) : (
  <p>No enterprise found</p>
   )}
   
  

        {/* <label className='name-bussiness'>Bussiness Unit</label> */}
        {errors.name && <p className='error-texts'>Bussiness unit required</p>}
        <input  className={`input-bussiness ${errors.name? "error-borders":""}`} placeholder='Bussiness Unit' name='name' onChange={handleInput} value={input.name || ""}></input> <br></br>

        {/* <label className='name-bussiness'>Description</label> */}
        {errors.description &&<p className='error-texts'>Description required</p>}
        <input  className={`input-bussiness ${errors.description? "error-borders":""}`} name='description' placeholder='Description' onChange={handleInput} value={input.description || ""}></input> <br></br>

        {/* <label className='name-bussiness'>Industry</label> */}
        {errors.industry && <p className='error-texts'>Industry required</p>}
        <input className={`input-bussiness ${errors.industry? "error-borders":""}`} name='industry' placeholder='Industry' onChange={handleInput} value={input.industry || ""}></input> <br></br>

        {/* <label className='name-bussiness'>Contact-Email</label> */}
        {errors.contactEmail && <p className='error-texts'>Email required</p>}
        <input className={`input-bussiness ${errors.contactEmail? "error-borders":""}`} name='contactEmail' placeholder='Contact-Email' onChange={handleInput} value={input.contactEmail || ""}></input> <br></br>

        {errors.isdCode &&<p className='error-texts'>ISD Code required</p>}
        
         {
        isdvalue && (
          <div > 
            {/* <label className='name-bussiness'>ISD-Code</label> */}

            <select name="isdCode" onChange={handleInput} value={input.isdCode || ""} className={`input-bussiness ${errors.contactEmail? "error-borders":""}`}>
               <option value="" >-- Select ISD Code --</option>
              {isdvalue.map((d)=>(
                <option key={d.id} value={d.storeValue} style={{color:"blue"}} >
                  {d.codeValue}</option>
              ))}
            </select>
          </div>
        )
          }

        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        {/* <label className='name-bussiness'>Contact Number</label> */}
         {errors.contactPhone && <p className='error-texts'>Phone required</p>}
        <input className={`input-bussiness ${errors.contactPhone? "error-borders":""}`} placeholder='Contact-Phone' name='contactPhone' onChange={handleInput} value={input.contactPhone || ""}></input> <br></br>

       
        
        <button  onClick={saveData} id='save'>Save</button>  
        <button id='review'  onClick={()=>navigate('/bussinessunit/review')}>Review</button>

      </form>


</div>
      


    </div>






    </div>
  )
 }


export default BussinessUnitMain