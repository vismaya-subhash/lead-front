import React, { useEffect, useState } from 'react'
import Main from './Main'
import axios, { Axios } from 'axios'
import { toast } from "react-toastify";
import './District.css'
import { useActionData, useNavigate } from 'react-router-dom'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";

const District = () => {
    const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
    const decodedBuid = businessUnitId || null;


   const [input,setInput]=useState({})
   
     const [eid,SetEid]= useState(null)
     const [buid,SetBuid]=useState(null)
     const [rid,SetRid]= useState(null)
     const [cid,SetCid]=useState(null)
     const [zid,SetZid]=useState(null)
     const [sid,SetSid]=useState(null)
   

    const [enterprise,SetEnterprise]=useState([])
     const[bussiness,SetBussiness]=useState([])
     const [region,SetRegion]=useState([])
     const [country,SetCountry]=useState([])
     const [zone,SetZone]=useState([])
     const[state,SetState]=useState([])
     const [activeInp,SetActiveInp]=useState([])
  
    const[ename,setEname]=useState("")
     const token=sessionStorage.getItem("token")
     
     const navigate=useNavigate();


// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")
const {containerRef,handleKeyDown}=useFormNavigation();


useEffect(() => {
  console.log("bussiness unit id in DISTRICT url", decodedBuid);
}, [decodedBuid]);

const[errors,setErrors]=useState({
  name:false,
  description:false
});


// ...input handle.........................................

const handleInput =(e)=>{
  const {name,value}=e.target
  setInput({...input,[name]:value})

  if(name==="bussinessUnitId"){
    SetBuid(value)
    console.log("bussinessUnitId buid",value)
    console.log("hi")
  }

  if(name==="regionId"){
    SetRid(value)
    console.log("regionId rid",value)
  }

 if(name==="countryId"){
  SetCid(value)
  console.log("countryId",value)
 }

 if(name==="zoneId"){
  SetZid(value)
  console.log("zoneId",value)
 }

if(name==="stateId"){
  SetSid(value)
  console.log("stateId",value)
}
}


// .....fetch usactive...............................................

useEffect(()=>{
  axios.get(`${serverUrl}/master/code?name=isactive/values`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    SetActiveInp(Array.isArray(response.data)? response.data:response.data.codeValues)
  })
  .catch((err)=>{
    console.log("error in active fetching")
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





  // ......fetch  and bussnies unit...................

  useEffect(()=>{
    
    const fetchBussinessUnit= async()=>{
      try {
        



    //  ....fetch bussiness unit........................................
    if(!eid) return;

    let url=''
    if(decodedBuid){
      url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
    }else{
      url=`${serverUrl}/enterprises/${eid}/bussinessunits`
    }

    const bussinessResponse=  await axios.get(url,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    // SetBussiness(Array.isArray(bussinessResponse.data)? bussinessResponse.data:[bussinessResponse.data])
    const data=Array.isArray(bussinessResponse.data)? bussinessResponse.data:[bussinessResponse.data]
    SetBussiness(data)
    SetBuid(data[0]?.buid)
    console.log(" bussiness unit id in district",data[0]?.buid)
    // bussinessResponse.data needed beacuse because response just a body like status,ok data is inside in it
    
      } catch (error) {
        console.log("error in bussiness unit fetcing")
      }
    }
    fetchBussinessUnit();
  },[eid])


//  fetch regionss..........................................................................

useEffect(()=>{

  if( !eid || !buid) return;

  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response=>{
    const rvalue=Array.isArray(response.data)? response.data:[response.data] || []
    SetRegion(rvalue)
  }))
  .catch((err)=>{
    console.log("error",err?.response?.data)
  })
}, [eid,buid])


// ................Country fetch.....................................................

useEffect(()=>{

  if( !eid || !buid || !rid) return;

  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    SetCountry(Array.isArray(response.data)? response.data:[response.data] || [])
  })
  .catch((err)=>{
    console.log("error in country fetching",err?.response?.data)
  })
},[eid,buid,rid])


// ..............Zone fetch...............................................

useEffect(()=>{

  
const fetchZone = async()=>{
  try {

     if( !eid || !buid || !rid || !cid) return;

    const zoneResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    SetZone(Array.isArray(zoneResponse.data)?zoneResponse.data:[zoneResponse.data] || [])

  } catch (error) {
    console.log("error in zone fetch...")
  }
}
fetchZone();
},[eid, buid, rid, cid])


// ..........State fetch............................


useEffect(()=>{

  
const fetchState = async()=>{
  try {

     if( !eid || !buid || !rid || !cid || !zid) return;

    const stateResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    SetState(Array.isArray(stateResponse.data)?stateResponse.data:[stateResponse.data] || [])

  } catch (error) {
    console.log("error in state fetch...")
  }
}
fetchState();
},[eid, buid, rid, cid, zid])


// validation.............................................

const validate = () => {
  const newErrors = {
    name: !input.name || input.name.trim() === "",
    description: !input.description || input.description.trim() === ""
  };

  setErrors(newErrors);

  return !newErrors.name && !newErrors.description;
};


// ...........District create.................................................................


const saveDistrict= async(e)=>{
e.preventDefault();
if (!validate()) return;  // stop saving

  try {
    
   const districtResponse= await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states/${sid}/districts`,input,{
    headers:{
      Authorization: `Bearer ${token}`
    }
   })

   toast.success("district created sucessfully")


  } catch (error) {
   console.log("STATUS:", error?.response?.status);
  console.log("DATA:", error?.response?.data);
  }
}



  return (
    <div>
 
  <Main/>
 <h2 className='district'>District</h2>
  <form className='districtForm' ref={containerRef} onKeyDown={handleKeyDown}>

  <label className='enterprise-name'>Enterprise: {ename}</label> <br></br> <br></br>


{/* <label className='lable-name'>Bussiness Unit</label> <br></br> */}
    {/* {
      bussiness &&(
      <select onChange={handleInput} name='bussinessUnitId' className='value-name'>
      <option>---Select Bussiness Unit--------</option>
      {
        bussiness.map((bu)=>(
          <option key={bu.id} value={bu.buid}>{bu.name}</option>
        ))
      }
      </select>
      )
    }  */}

        {bussiness.length>0 &&(
            <input className='value-name' value={bussiness[0]?.name} readOnly></input>
          )}


    <br></br> <br></br>






{/* <label className='lable-name'>Region</label> <br></br> */}
{
  region &&(
    <select name='regionId' onChange={handleInput} className='value-name'>
      <option>---Select Region----------------</option>
      {region.map((re)=>(
        <option key={re.id} value={re.rid}>{re.name}</option>
      ))}
    </select>
  )
} <br></br> <br></br>
 

{/* <label className='lable-name'>Country</label> <br></br> */}
  { country &&(
    <select onChange={handleInput} name='countryId' className='value-name'>
      <option>---Select Country---------------</option>
      {
        country.map((c)=>(
          <option key={c.id} value={c.cid}>{c.name}</option>
        ))
      }
    </select>
  )} <br></br> <br></br>


{/* <label className='lable-name'>Zone</label> <br></br> */}
 {
  zone &&(
    <select  onChange={handleInput} name='zoneId' className='value-name'>
      <option>---Select Zone------------------</option>
      {
        zone.map((z)=>(
          <option key={z.id} value={z.zid}>{z.name}</option>
        ))
      }
    </select>
  )
 }
 <br></br> <br></br>


{/* <label className='lable-name'>State</label> <br></br> */}
 {
  state &&(
    <select onChange={handleInput} name='stateId' className='value-name'>
      <option>---Select State------------------</option>
      {
        state.map((s)=>(
          <option value={s.sid} key={s.id}>{s.name}</option>
        ))
      }
    </select>
  )
 } <br></br> <br></br>


  {/* <label className='lable-name' >District:</label> */}
   {errors.name && <p className="error-text">Name is required</p>}
  <input onChange={handleInput} name="name" placeholder='District' className={`value-name ${errors.name ? "error-border" : ""}`}></input> <br></br> <br></br>

  {/* <label className='lable-name'>Description</label> */}
  {errors.description && <p className="error-text">Description is required</p>}
  <input onChange={handleInput} name="description" placeholder='Description'  className={`value-name ${errors.name ? "error-border" : ""}`}></input> <br></br> <br></br>
 

 {/* <label className='lable-name'>Is Active</label> <br></br>
 {
  activeInp &&(
    <select name='active' onChange={handleInput} className='value-name'>
      <option>---Select ----------------------</option>
      {
        activeInp.map((act)=>(
          <option key={act.id} value={act.storeValue}>{act.codeValue}</option>
        ))
      }
    </select>
  )
} */}
 <br></br> 

 <button id='saveDistrict' type='button' onClick={saveDistrict}>Save</button>
 <button id='reviewDistrict' onClick={()=>navigate('/district/review')}>Review</button>
 
  </form>

    </div>
  )
}

export default District