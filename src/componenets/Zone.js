import React, { use, useEffect, useState } from 'react'
import './Zone.css'
import Main from './Main'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";
const Zone = () => {


  const token=sessionStorage.getItem("token")

  const [input,setInput]=useState({})

  const [enterprise,SetEnterprise]=useState([])
  const [eid,SetEid]= useState(null)
  const [buid,SetBuid]=useState(null)
  const [rid,SetRid]= useState(null)
  const [cid,SetCid]=useState(null)

  const [zoneInp,SetZoneInp]=useState([])

  const[bussiness,setBussiness]=useState([])
  
   const [region,SetRegion]=useState([])
    const [country,SetCountry]=useState([])
    const [activeInp,SetActiveInp]=useState([])

    const[ename,setEname]=useState("")

  const navigate=useNavigate();

//        const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const{containerRef,handleKeyDown}=useFormNavigation();

const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid= businessUnitId || null;



const[errors,setErrors]=useState({
  name:false,
  description:false
})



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




// .........Bussinessunit fetching........................

useEffect(()=>{

if(!eid) return;

let url=""
if(decodedBuid){
  url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
}else{
  url=`${serverUrl}/enterprises/${eid}/bussinessunits`
}

  axios.get(url,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    const evalues=Array.isArray(response.data)? response.data:[response.data]
    setBussiness(evalues)
    SetBuid(evalues[0]?.buid)
    console.log("bussiness unit id in zone",evalues[0]?.buid)

  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
  })

},[eid,decodedBuid])


// ....isActive fetching...............................................

useEffect(()=>{
  axios.get(`${serverUrl}/master/code?name=isactive/values`,{
    headers:{
      Authorization :`Bearer ${token}`
    }
  })
  .then((response)=>{
    SetActiveInp(Array.isArray(response.data)? response.data:response.data.codeValues || [])
    
  })
  .catch((err)=>{
    console.log("error in active getting",err?.response?.data)
  })
},[])










// ........input fetching......................

const handleInput =(e)=>{

const{name,value}=e.target
setInput({...input,[name]:value})

if(name ==="bussinessUnitId"){
  SetBuid(value)
  console.log("bussinessid=",value)
}

if(name ==="regionId"){
  SetRid(value)
  console.log("regionid=",value)
}

if(name ==="countryId"){
  SetCid(value)
  console.log(value)
}


}





// fetch regions..............................................

useEffect(()=>{

 
 if(!eid || !buid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    const rvalue=Array.isArray(response.data)? response.data:[response.data]
    SetRegion(rvalue)
  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
  })
  
},[eid, buid])


// ...countries fetch................................................................
useEffect(()=>{
  if(!eid || !buid || !rid) return;


 axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,{
  headers:{
    Authorization: `Bearer ${token}`
  }
 })
 .then((response)=>{
  const cvalue=Array.isArray(response.data)? response.data:[response.data] ||[]
  SetCountry(cvalue);

  console.log("country value",cvalue)
 })

 .catch((err)=>{
  console.log("error",err?.response.data)
 })
},[eid,buid,rid])


////validate............................................

const validate=()=>{
  const newError={
    name:!input.name ||  !input.name.trim()==="",
    description:!input.description || !input.description.trim()===""

  }
  setErrors(newError)
  return !newError.name && !newError.description
}


// ....................Zone create..............................................

const saveZone = async (e)=>{
  e.preventDefault();
  if(!validate()) return;
try {
  const zoneResponse = await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones`,input,{
  headers:{
    Authorization:`Bearer ${token}`
  }
})

toast.success("zone created")
} catch (error) {

  console.log("error in zone",error?.response?.data)
  toast.error("error in zone creation")
  
}


}




  return (

    <div>

    <Main/>
    <h2 className='zone'>Zone</h2> 
    <form className='zoneForm' ref={containerRef} onKeyDown={handleKeyDown}>

     <label name="enterpriseId" className='enterprise-name' n>Enterprise :{ename}</label > <br></br> <br></br>

    {/* <label className='lable-name'>Bussiness Unit</label> */}
    {/* {
      bussiness &&(
        <select onChange={handleInput} name='bussinessUnitId' className='value-name'>
          <option>---Select Bussiness Unit----</option>
          {bussiness.map((bu)=>(
            <option key={bu.id} value={bu.buid}>{bu.name}</option>
          ))}
        </select>
      )
    } */}


     {bussiness.length>0 &&(
      <input className='value-name' value={bussiness[0]?.name} readOnly></input>
    )}
  <br></br> <br></br>

  {/* <label className='lable-name'>Region</label> */}
  {
    region &&(
      <select onChange={handleInput} name='regionId' className='value-name'>
        <option>---Select Region-------------</option>
        {region.map((r)=>(
          <option key={r.id} value={r.rid}>{r.name}</option>
        ))}
      </select>
    )
  }
  <br></br> <br></br>


{/* <label className='lable-name'>Country</label> */}
  {
    country &&(
      <select onChange={handleInput} name='countryId' className='value-name'>
        <option>--Select Country-------------</option>
        {
          country.map((c)=>(
            <option key={c.id} value={c.cid}>{c.name}</option>
          ))
        }
      </select>
    )
  }
  <br></br> <br></br>

   {/* <label className='lable-name'>Zone Name</label> */}
   {errors.name && <p className='error-text'>Zone required</p>}
  <input onChange={handleInput} name="name" placeholder='Zone' className={`value-name ${errors.name? "error-border":""}`}></input> <br></br> <br></br>

  {/* <label className='lable-name'>Description</label> */}
  {errors.description && <p className='error-text'>Description required</p>}
  <input onChange={handleInput} name="description" placeholder='Description' className={`value-name ${errors.description? "error-border":""}`}></input> <br></br> <br></br>

{/* <label className='lable-name'>Is Active</label> <br></br>
  {activeInp &&(
    <select onChange={handleInput} name='active' className='value-name'>
      <option>---Select----------------------</option>
      { activeInp.map((active)=>(
        <option value={active.storeValue}>{active.codeValue}</option>
      ))}
    </select>
  )} <br></br> <br></br> */}



  <button id='save' onClick={saveZone}>Save</button>
  <button id='review' onClick={()=>navigate("/zone/review")}>Review</button>
   

    </form>


    </div>
  )
}

export default Zone