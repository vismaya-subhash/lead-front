import React, { useEffect, useState } from 'react'
import Main from './Main'
import './Country.css'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";
const Country = () => {
  const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
  const decodedBuid = businessUnitId || null;

const token=sessionStorage.getItem("token")

const [enterprise,SetEnterprise]=useState([])
  const [bussiness,SetBussiness]=useState([])
  const [region,SetRegion]=useState([])
  const [activeInp,SetActiveInp]=useState([])
  const [countryInp,setCountryInp] =useState({})
  const [eid,SetEid] =useState(null)
  const [buid,SetBuid] =useState(null)
  const [rid,SetRid]=useState(null)

const[ename,setEname]=useState("")

  const navigate =useNavigate();

// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const{containerRef,handleKeyDown}=useFormNavigation();


const [errors,setErrors]=useState({
  name:false,
  description:false
})

  // fetch enterprise...................................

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



/// FETCH BUSSINESS UNITS.................................
  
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

  .then((response)=>{
    const values=Array.isArray(response.data)?response.data :[response.data]
    SetBussiness(values)
    SetBuid(values[0]?.buid)
    console.log("bussienss unit id in contry",values[0]?.buid)
    

  })
 .catch((err)=>{
  console.log("error",err?.response?.data)
  toast.error("error in bussinsess unit fetching")
 })
 

  },[eid]) 


// .........input  changess.................................................


const handleInput =(e)=>{
  const {name,value}=e.target; 
  
  setCountryInp({...countryInp,[name]:value})

  if(name==="bussinessUnitId"){
    SetBuid(value)
    
  }

if(name==="regionId")
SetRid(value)
console.log("regionId",value)
}





  // fetchin regions..............................................

  useEffect(()=>{

    if( !eid || !buid) return;
      
    console.log("fetching eid and buid",{eid,buid})
 
    axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
      headers:{
        Authorization:  `Bearer ${token}`
      }
    })
    .then((response)=>{

     const rvalues=Array.isArray(response.data)? response.data:[response.data] || []
     SetRegion(rvalues)

    })
    .catch((err)=>{
      console.log("err",err?.response?.data)
      toast.error("error in region get")
    })
    

  },[eid, buid])







  // fetch active/inactive.......................................................

  useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=isactive/values`,{
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
    .then((response)=>{
        const avalues=Array.isArray(response.data)? response.data:response.data.codeValues || [];
        SetActiveInp(avalues)
    })

    .catch((err)=>{
      console.log("error",err?.response?.data)
      toast.error("error in active get")
    })
  },[])

/// validate................................................  
 const validate=()=>{
  const newError={
    name:!countryInp.name ||  !countryInp.name.trim()==="",
    description:!countryInp.description || !countryInp.description.trim()===""

  }
  setErrors(newError)
  return !newError.name && !newError.description
}
 


// ....Save Country.......................................................

const saveCountry = async(e)=>{
  e.preventDefault()
  if(!validate()) return;
  try {
    await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,countryInp,{
      headers:{
        Authorization:  `Bearer ${token}`
      }
    })
   
    
    toast.success("country created")



  } catch (error) {
    console.log("err",error?.response?.data)
    toast.error("error in country creations")
  }
}


const goPath=(path)=>{
  navigate(`${path}`)
}

  return (
    <div>


      <Main/>

     <h2 className='country'>Country</h2> <br></br>
     <form className='countryForm' ref={containerRef} onKeyDown={handleKeyDown}>

     <label name="enterpriseId" className='enterprise-name'>Enterprise : {ename}</label> <br></br> <br></br>

    {/* <label className='lable-name'>Bussiness Unit</label> */}

    {/* {
      bussiness &&(
        <select onChange={handleInput} name='bussinessUnitId' className='value-name'>
         <option>--Select Bussiness Unit----</option>
         {
          bussiness.map((b)=>(
            <option key={b.id} value={b.buid}>{b.name}</option>
          ))
         }

        </select>
      )
    }  */}

    {bussiness.length>0 &&(
      <input className='value-name' value={bussiness[0]?.name} readOnly></input>
    )}
     <br></br> <br></br>


   
    {/* <label className='lable-name'>Region</label> */}
    {
      region &&
      <select onChange={handleInput} name='regionId' className='value-name'>
        <option>--Select Region----</option>
        {region.map((r)=>(
          <option key={r.id} value={r.rid}>{r.name}</option>
        ))}
      </select>
    } <br></br> <br></br>


    {/* <label className='lable-name'>Country Name</label> */}
    {errors.name && <p className='error-text'>Country required</p>}
    <input onChange={handleInput} name='name' placeholder='Country' className={`value-name ${errors.name? "error-border":""}`}></input> <br></br> <br></br>

    {/* <label className='lable-name'>Description</label> */}
        {errors.description && <p className='error-text'>Description required</p>}
    <input onChange={handleInput} name='description' placeholder='Description'  className={`value-name ${errors.description? "error-border":""}`}></input> <br></br>

    {/* <label className='lable-name'>Is Active</label> <br></br>
    {
      activeInp &&(
        <select onChange={handleInput} name='active' className='value-name'>
           <option>---Select---</option>
           {
            activeInp.map((act)=>(
              <option key={act.id} value={act.storeValue}>{act.codeValue}</option>
            ))
           }

        </select> 
        
      )
    }  <br></br> <br></br> */}

    <button id='save' onClick={saveCountry}>Save</button>
    <button id='review' onClick={()=>goPath(`/country/review`)}>Review</button>

     </form>




    </div>
  )
}

export default Country