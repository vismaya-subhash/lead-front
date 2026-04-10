import axios from 'axios'
import { toast } from "react-toastify";
import React, { useEffect, useState } from 'react'
import Main from './Main'
import './State.css'
import { useNavigate } from 'react-router-dom'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";

const State = () => {
  const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
  const decodedBuid= businessUnitId || null;
 
 
 
   const [input,setInput]=useState({})
 
   const [eid,SetEid]= useState(null)
   const [buid,SetBuid]=useState(null)
   const [rid,SetRid]= useState(null)
   const [cid,SetCid]=useState(null)
   const [zid,SetZid]=useState(null)
 
   const [zoneInp,SetZoneInp]=useState([])
 
   const[enterprise,SetEnterprise]=useState([])
   const[bussiness,SetBussiness]=useState([])
   
   const [region,SetRegion]=useState([])
   const [country,SetCountry]=useState([])
   const [zone,SetZone]=useState([])
   const [activeInp,SetActiveInp]=useState([])

   const[ename,setEname]=useState("")


   const token=sessionStorage.getItem("token")
const navigate=useNavigate();

//      const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const {containerRef,handleKeyDown}=useFormNavigation();

useEffect(() => {
  console.log("bussiness unit id in state url", decodedBuid);
}, [decodedBuid]);

const [errors,setErrors]=useState({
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



  //  fetch business unit..........................................................

   useEffect(()=>{

   if(!eid) return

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
    .then((resposne)=>{
      const data=Array.isArray(resposne.data)? resposne.data: [resposne.data] || [resposne.data]
      SetBussiness(data)
      SetBuid(data[0]?.buid)
      console.log(" bussiness unit id in state",data[0]?.buid)
      
    })
 
   .catch((err)=>{
    console.log("error in bussiness fetching",err?.resposne?.data)
   })

   },[eid])


  //  ...................onchange inputs...........................................

  const handleInput =(e)=>{
    const{name,value}=e.target;
    setInput({...input,[name]:value})

    if(name==="bussinessUnitId"){
      SetBuid(value)
      console.log("bussinessunit id",value)
    }

    if(name==="regionId"){
      SetRid(value)
      console.log("regionid",value)
    }

    if(name==="countryId"){
      SetCid(value)
      console.log("countryId",value)
    }

   if(name==="zoneId"){
    SetZid(value)
    console.log("zoneId",value)
   }
  }



  // ....Region Fetch..............................................................

  useEffect(()=>{
    if(!eid || !buid ) return;
    axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    .then((resposne)=>{
      SetRegion(Array.isArray(resposne.data)? resposne.data:[resposne.data] || [])
    })
    .catch((err)=>{
      console.log("error",err?.resposne?.data)
    })

  },[eid,buid])


//   Country fetc...............................................................

useEffect(()=>{

  if(!eid || !buid || !rid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    SetCountry(Array.isArray(response.data)? response.data:[response.data] || []);


  })
  .catch((err)=>{
    console.log("error in country get",err?.response?.data)
  })
},[eid,buid,rid])



// ..........Zone fetching........................................................

useEffect(()=>{
    if(!eid || !buid || !rid || !cid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    SetZone(Array.isArray(response.data)? response.data:[response.data] || [])
  })
  .catch((err)=>{
    console.log("error in zone fetching",err?.response?.data)
  })
},[eid,buid,rid,cid])


// ..............Fetching Active or isActive..........................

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
    console.log("error in active fetching",err?.response?.data)
  })
})


/// validation.................................................

const validate =()=>{
  const newError={
    name: !input.name || !input.name.trim()==="",
    description: !input.description|| !input.description.trim()===""
  }
  setErrors(newError)
  return !newError.name && !newError.description;
}

// ..............State CReate........................................................................

const saveState =async (e)=>{
  e.preventDefault();
  if (!validate()) return;

  try {
      const stateResponse=await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states`,input,{
           headers:{
            Authorization: `Bearer ${token}`
           }
  })

  toast.success("state created")
  setInput({})

  } catch (error) {
    console.log("error in state create",error?.response?.data)
  }

}





  return (
    <div>
   <Main/>
   <h2 className='state'>State</h2>
   <form className='stateForm' ref={containerRef} onKeyDown={handleKeyDown}>

  

   <label className='enterprise-name'>Enterprise:{ename}</label> <br></br> <br></br>


  {/* <label className='lable-name'>Bussiness Unit</label> <br></br> */}
  {/* {
    bussiness &&(
      <select onChange={handleInput} name='bussinessUnitId' className='value-name'>
        <option>---Select BussinessUnit--------</option>
        {
          bussiness.map((bu)=>(
            <option value={bu.buid} key={bu.id}>{bu.name}</option>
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
  { region &&(
    <select name='regionId' onChange={handleInput} className='value-name'>
      <option>---Select Region---------------</option>
      {
        region.map((r)=>(
          <option key={r.id} value={r.rid}>{r.name}</option>
        ))
      }
    </select>
  )} <br></br> <br></br>


  {/* <label className='lable-name'>Country</label> */}
  {
    country &&(
      <select onChange={handleInput} name="countryId" className='value-name'>
        <option>---Select Country---------------</option>
        {
          country.map((c)=>(
            <option key={c.id}  value={c.cid}>{c.name}</option>
          ))
        }
      </select>
    )
  } <br></br> <br></br>



  {/* <label className='lable-name'>Zone</label> */}
  {
    zone &&(
      <select name='zoneId' onChange={handleInput} className='value-name'>
        <option>----Select Zone------------------</option>
        {
          zone.map((z)=>(
            <option key={z.id} value={z.zid}>{z.name}</option>
          ))
        }
      </select>
    )
  }<br></br> <br></br>
 
   {/* <label className='lable-name'>State Name</label> <br></br> */}
   {errors.name && <p className='error-text'>State required</p>}
  <input onChange={handleInput} value={input.name || ""} name="name" placeholder='State' className={`value-name ${errors.name? "error-border":""}`}></input> <br></br> <br></br>

  {/* <label className='lable-name'>Description</label> <br></br> */}
  {errors.description && <p className='error-text'>Description required</p>}
  <input onChange={handleInput} value={input.description || ""} name="description" placeholder='Description' className={`value-name ${errors.description? "error-border":""}`}></input> <br></br> <br></br>
   
 
   {/* <label className='lable-name'>Is Active</label> */}
   {/* {
    activeInp &&(
      <select name='codeValue' onChange={handleInput} className='value-name'>
        <option>----Select-------</option>
        {
          activeInp.map((act)=>(
            <option value={act.storeValue}>{act.codeValue}</option>
          ))
        }
      </select>
    )
   } <br></br> */}


  <button id='save' onClick={saveState}>Save</button>
<button id='review' type='button' onClick={()=>navigate("/state/review")}>Review</button>


   </form>

    




    </div>
  )
}

export default State