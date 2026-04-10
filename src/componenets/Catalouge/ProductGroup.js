import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import Catalogue from './Catalogue';
// import './Catalogue.css';
import './ProductGroup.css'
import useFormNavigation from '../../hooks/useFormNavigation';
import { useSelector } from "react-redux";


const ProductGroup = () => {

const token=sessionStorage.getItem("token");

// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const { containerRef, handleKeyDown } = useFormNavigation();

const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;

 const [enterprise,SetEnterprise]=useState({})
const [eid,setEid]=useState("")
const[ename,setEname]=useState("")

const[bussinesses,setBussinesses]=useState([])
const[selectBussiness,setSelectBussiness]=useState({})
const[buid,setBuid]=useState("")
const[bname,setBname]=useState("")

const[input,setInput]=useState({
  product: "",
  description: ""
});

const[errors,setErrors]=useState({})


const[showPrompt,setShowPrompt]=useState(false)


// ......enterprise fetching.......................................................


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
        
      if(!eid) return;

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
           console.log('bussiness unit in product group',bvalue[0]?.buid)
           console.log(bvalue)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
        })



},[eid])

//.............onChange handle bussiness value...............................

// const handleBussinessValue=(e)=>{
// const{name,value}=e.target;
// const selectBuId=value;
// console.log("select  bussinessID",selectBuId)
// setBuid(selectBuId)
// const sBussinessdata=bussinesses.find(bu=>bu.buid===selectBuId)
// console.log("selected bussiness",sBussinessdata)
// setBuid(selectBuId)
// }

//................onChange inputss.............................................

const handleInput=(e)=>{
  const{name,value}=e.target;
  setInput({...input,[name]:value})
}


// bussiness input for one bussiness unit..........

// useEffect(()=>{
//   if(bussinesses.length===1){
//     setBuid(bussinesses[0]?.buid)
//     console.log("selected bussiness unit d for product group",bussinesses[0]?.buid)
//   }
// },[bussinesses])

/// form validation...................................................


const validateForm=()=>{

  let temp={};

  if(!input.product?.trim()) temp.product="Please enter product Group";
  if(!input.description?.trim()) temp.description="Description is required";

  setErrors(temp);
  return Object.keys(temp).length==0;
}


//................create product group......................................

const createPG= async(e)=>{
  e.preventDefault();
  if(!validateForm()){
    
    // alert("fill all fields")
    setShowPrompt(true)
    return;
  }

    if (!eid || !buid) {
    toast.warning("Please select enterprise and business unit");
    return;
  }
  try {
    const pgResponse= await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_group`,input,{
      headers:{
        Authorization: `Bearer ${token}`
      }
    })
    toast.success("product group created sucessfully")
  } catch (error) {
    console.log("error in product group ",error?.response.data)
    toast.error("error in product group create")
    setInput({})
  }

}




  return (
    <div>ProductGroup
    <Catalogue/>

     <form className='productGroupForm' ref={containerRef} onKeyDown={handleKeyDown}>

    <label className='catalogue-enterprise'>Enterprise- {ename}</label> <br></br> <br></br>


     {/* <select className='value-name' onChange={handleBussinessValue} value={buid}>
    {bussinesses.length>1 &&(
     
        <option>----Choose Bussiness Unit-----</option>
    )}
         { bussinesses.map((bu)=>(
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

    { errors && <p className='error-productGroup'>{errors.product}</p>}
    <input placeholder='product name' name='product' className='value-name' onChange={handleInput}></input> <br></br> <br></br>
  
     { errors && <p className='error-productGroup'>{errors.description}</p>}
     <input placeholder='Description' name='description' className='value-name' onChange={handleInput}></input> <br></br> <br></br>

    <button id='createP' onClick={createPG}>Create</button>
    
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

export default ProductGroup