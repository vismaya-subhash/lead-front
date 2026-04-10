import React, { useEffect, useState } from 'react'
import Main from './Main'
import { useNavigate } from 'react-router-dom'
import './Region.css'
import axios from 'axios'
import { toast } from "react-toastify";
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";

const Region = () => {
const navigate=useNavigate();


const [regioninput,SetRegioninput]=useState([])
const[eid,SetEid]=useState(null)
const[ename,setEname]=useState("")
const[buid,SetBuid]=useState(null)
const [bussinessunit,setBussinessunit]=useState([])
const[enterprise,SetEnterprise]=useState([])

const [isactive,SetIsactive]=useState([])

const token=sessionStorage.getItem("token")



const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;


// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;


const serverUrl = sessionStorage.getItem("serverUrl");

const {containerRef,handleKeyDown}=useFormNavigation();

const[errors,setErrors]=useState({
  name:false,
  description:false
})

//  Gett Enterprisee Data ..............................................................

// useEffect(()=>{
//   axios.get(`http://localhost:8080/enterprises`,{
//     headers:{
//       Authorization:`Bearer ${token}`
//     }
//   })
//   .then((response)=>{
//     const data=Array.isArray(response.data)? response.data:[response.data]
//     setEnterprise(data)
//     alert("enterprise got")
//   })
//   .catch((err)=>{
//     console.log("error",err?.response.data)
     
//     alert("error in enterprise fetching")
//   })
// },[])


// Get isActive...........................................

useEffect(()=>{
  axios.get(`${serverUrl}/master/code?name=isactive/values`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })

  .then((response)=>{
    const values=Array.isArray(response.data)? response.data:response.data.codeValues || [];
    SetIsactive(values)
    // alert("active got data")
  })
.catch((err)=>{
  console.log("error",err?.response?.data)
})

},[])





// ......enterprise fetching.......................................................

  useEffect(()=>{
if(!serverUrl) return;

    axios.get(`${serverUrl}/enterprises`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response)=>{
     
      const data = Array.isArray(response.data) ? response.data : [response.data];
      console.log("Enterprise API response:", response.data);  // ✅ ADD THIS

     SetEnterprise(data);

     const enterprise = data[0];
     console.log("enterprise id",enterprise.eid)

     
        SetEid(enterprise?.eid);
        setEname(enterprise?.name);
     

      console.log("Enterprise data:", data);
      console.log("Enterprise ID:", enterprise?.eid);
      
        //  localStorage.setItem("enterprisedata",JSON.stringify(response.data))
        //  alert("data get")
    })
    .catch((error)=>{
      console.log("full errror-",error)
      console.log(" partial-errror-",error?.response)
        console.log("errror-",error?.response?.data)
        toast.error("error in enterprise get")
    })
  },[serverUrl])






//  Get bussiness units..........................................................................

useEffect(()=>{

  if(!eid ) return;

 
  console.log("Calling BU API with eid:", eid);
   let url=`${serverUrl}/enterprises/${eid}/bussinessunits`

   if(decodedBuid){
    url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
   }

  axios.get(url,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const bu=Array.isArray(response.data)? response.data:[response.data]
    setBussinessunit(bu)
    SetBuid(bu[0]?.buid)
    console.log("bussiness unit in region",bu[0]?.buid)
    console.log("busssiness units under enterprise",bu)
    // localStorage.setItem("bussinessunit",JSON.stringify(bu))
     
    // alert("bussiness units got")
  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
    toast.error("error in bussiness unit fetching")
  })

},[eid,decodedBuid,token])



// ..........input handle...........................................................

const handleInput=(e)=>{
 
  const {name,value}=e.target;
  SetRegioninput({...regioninput,[name]:value})
 
  if(name === "bussinessUnitId"){
    console.log("buid",value)
    SetBuid(value)
  }

 
}


// ....validate.......................................................

const validate=()=>{
  const newError={
    name: !regioninput.name || !regioninput.name.trim()==="",
    description:!regioninput.description || !regioninput.name.trim()===""
  }
  setErrors(newError)
  return !newError.name && !newError.description
}

//  ..........save region......................................................................

const saveRegion = async (e)=>{
  e.preventDefault();
  if(!validate()) return;
  const buid = decodedBuid;
  if(!buid){
    toast.warning("Business Unit is not selected");
    return;
  }
  try {
     
    await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,regioninput,{
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
  
    toast.success("region created sucessfully")
  } catch (err) {
    console.log("error",err?.response?.data)
    console.log("full error",err)
    toast.error("error in region post")
  }

}




  return (
    <div>

   <Main/>

     

      {/* <div className='paneladdress'>
      <button id='countryId' onClick={()=>{navigate('/bussinessUnit')}}>Region</button>
       <button id='addressId' onClick={()=>{navigate('/addressCreate')}}>Address</button>
    </div> <br></br> */}




    {/* .........form........................................................... */}
   <h2 className='region'>REGION</h2> <br></br>

    <form className='regionForm' ref={containerRef} onKeyDown={handleKeyDown}>
       
     
      <label className='enterprise-name'>Enterprise: {ename}</label> <br></br> <br></br>

       

      {/* <label className='lable-name'>Select Bussiness Unit</label> <br></br>  */}
  
      
          
    {bussinessunit.length > 0 && (
      <input className="value-name" placeholder='bussiness' value={bussinessunit[0]?.name || ""} readOnly/>
    )}
      
      
      <br></br> <br></br> 
      {/* <label className='lable-name'>Region Name</label> <br></br> */}
      {errors.name &&<p className='error-text'>Region required</p>}
      <input name='name' onChange={handleInput} className={`value-name ${errors.name? "error-border":""}`} placeholder='Enter region '></input><br></br> <br></br>

      {/* <lable className='lable-name'>Description</lable> <br></br> */}
      {errors.description &&<p className='error-text'>Description required</p>}
      <input name="description" onChange={handleInput} className={`value-name ${errors.description? "error-border":""}`}  placeholder='Description '></input><br></br> <br></br>

     
    
    <button onClick={saveRegion} id='save'>Save</button>
       <button id='review' onClick={()=>navigate('/region/review')}>Review</button>

    



    </form>

  



    </div>
  )
}

export default Region