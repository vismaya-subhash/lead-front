import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import './ServiceGroup.css'
import Catalogue from './Catalogue';
import useFormNavigation from '../../hooks/useFormNavigation';
import { useSelector } from "react-redux";

 const ServiceGroup = () => {

  const token=sessionStorage.getItem("token");
  
  // const PORT=process.env.REACT_APP_BACKEND_PORT;
  // const BASE_URL=process.env.REACT_APP_BASE_URL;
  

  const serverUrl=sessionStorage.getItem("serverUrl")

  const{containerRef,handleKeyDown}=useFormNavigation();

  const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
  const decodedBuid = businessUnitId || null
  console.log("bussiness unit in context of service group",decodedBuid)

    const [enterprise,SetEnterprise]=useState({})
  const [eid,setEid]=useState("")
  const[ename,setEname]=useState("")
  
  const[bussinesses,setBussinesses]=useState([])
  const[selectBussiness,setSelectBussiness]=useState({})
  const[buid,setBuid]=useState("")
  const[bname,setBname]=useState("")
  
  
  const[input,setInput]=useState({})

  const[errors,setErrors]=useState("")
  const[showPrompt,setShowPrompt]=useState(false)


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

     
        setEid(enterprise?.eid);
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





//    .......bussiness unit id fetch.................................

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
            Authorization :`Bearer ${token}`
        }
       })
       .then((response)=>{
           const bvalue=Array.isArray(response.data)? response.data:[response.data]
           setBussinesses(bvalue)
           setBuid(bvalue[0]?.buid)
           console.log("bussiness unit id of service group",bvalue[0]?.buid)
           console.log(bvalue)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
        })



},[eid])

//.............onChange handle bussiness value...............................

const handleBussinessValue=(e)=>{
const{name,value}=e.target;
const selectBuId=value;
console.log("select  bussinessID",selectBuId)
setBuid(selectBuId)
const sBussinessdata=bussinesses.find(bu=>bu.buid===selectBuId)
console.log("selected bussiness",sBussinessdata)
setBuid(selectBuId)
}


//................onChange inputss.............................................

const handleInput=(e)=>{
  const{name,value}=e.target;
  setInput({...input,[name]:value})
}


// bussiness input for one bussiness unit..........

useEffect(()=>{
  if(bussinesses.length===1){
    setBuid(bussinesses[0]?.buid)
    console.log("selected bussiness unit d for product sku",bussinesses[0]?.buid)
  }
},[bussinesses])


// form validation...............................................................

const formValidation=()=>{
  let temp={};

  if(!input.service?.trim()) temp.service='Service group required';
  if(!input.description?.trim()) temp.description='Description required';

  setErrors(temp)

  return Object.keys(temp).length===0;

   
}

const createSG= async(e)=>{
  e.preventDefault();

  if(!formValidation()){
    // alert("fill fileds")
    setShowPrompt(true)
    return;
  }

  try {
    
    const serviceGroupResponse= await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/service_group`,input,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    toast.success(" service group created sucessfully")
  } catch (error) {
    toast.error("error in servuce group created")
    console.log("error in service group create",error?.response?.data)
  }

}



  return (
    <div>
      
   <Catalogue/>

   <form className='serviceGroupForm' ref={containerRef} onKeyDown={handleKeyDown}>

    <label className='catalogue-enterprise'>Enterprise- {ename}</label> <br></br> <br></br>


    {/* <select className='value-name' onChange={handleBussinessValue} value={buid}> 
    {bussinesses.length>1 &&(
     
        <option>----Choose Bussiness Unit-----</option>
    )}
          {bussinesses.map((bu)=>(
            <option  key={bu.id} value={bu.buid}>{bu.name}</option>
          ))
        }
      </select> */}

    {
      bussinesses.length>0 &&(
        <input className='value-name' value={bussinesses[0]?.name} readOnly></input>
      )
    }


     <br></br> <br></br>

    {errors && <p className='error-serviceGroup'>{errors.service}</p>}
    <input placeholder='service group' name='service' className='value-name' onChange={handleInput}></input> <br></br> <br></br>

    {errors && <p className='error-serviceGroup'>{errors.description}</p>}
     <input placeholder='Description' name='description' className='value-name' onChange={handleInput}></input> <br></br> <br></br>

    <button id='createP' onClick={createSG}>Create</button>

    
    {showPrompt && (
            <div className="prompt-overlay-pg">
              <div className="prompt-box-pg">
                <p>Please fill all fields correctly</p>
                <button onClick={() => setShowPrompt(false)} style={{width:"130px",backgroundColor:"green",border:"none"}}>OK</button>
              </div>
            </div>
          )}
    
     </form>




    </div>
  )
}
export default ServiceGroup