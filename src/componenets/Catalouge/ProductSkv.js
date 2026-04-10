import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';

import Catalogue from './Catalogue';
import useFormNavigation from '../../hooks/useFormNavigation';
import { useSelector } from "react-redux";

const ProductSkv = () => {

  
    const token=sessionStorage.getItem("token");
    
    // const PORT=process.env.REACT_APP_BACKEND_PORT;
    // const BASE_URL=process.env.REACT_APP_BASE_URL;

    const serverUrl=sessionStorage.getItem("serverUrl");

    const{containerRef,handleKeyDown}=useFormNavigation();

    const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
    const decodedBuid=businessUnitId || null;
    console.log("bussiness unit in context of prosuct sku",decodedBuid)
    
      const [enterprise,SetEnterprise]=useState({})
    const [eid,setEid]=useState("")
    const[ename,setEname]=useState("")
    
    const[bussinesses,setBussinesses]=useState([])
    const[selectBussiness,setSelectBussiness]=useState({})
    const[buid,setBuid]=useState("")
    const[bname,setBname]=useState("")
  
    const[pGroups,setPGroups]=useState([])
     const[pGroupid,setPGroupid]=useState('')
     const[selectPoductGroup,setSelectProductGroup]=useState({})

     const[pTypes,setPTypes]=useState([])
     const[pTypeid,setPTypeid]=useState('')
     const[selectProductType,setSelectProductType]=useState({})
    
    const[input,setInput]=useState({
      "product":"",
      "description":""
    })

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
           console.log("bussiness unit id in product sku",bvalue[0]?.buid)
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

//...........fetchhh prooduct groups.........................
useEffect(()=>{
  if(!eid|| !buid ) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_group`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const groups=Array.isArray(response.data)?response.data :[response.data];
    setPGroups(groups)
    console.log("groups",groups)
  })
  .catch((err)=>{
    console.log("error in product group getting",err?.response?.data)
    toast.error("error in product group get")
  })
},[eid, buid])



//...............onChange to get group ids............................................

const handleGroupId=(e)=>{
  const {name,value}=e.target
  const seleProductGroupId=value;
  console.log("selected productgroup",seleProductGroupId);
  setPGroupid(seleProductGroupId)

}


//................get produ t types..............................................

useEffect(()=>{
    if(!eid|| !buid ||!pGroupid ) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_group/${pGroupid}/product_type`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    toast.success("product item fetch sucessfully")
    const types=Array.isArray(response.data)? response.data:[response.data];
    setPTypes(types)
    console.log("product type",types)
  })
  .catch((err)=>{
    toast.success("group types fetched sucessfully")
    console.log("errror in type fetching",err?.response.data)
  })
},[eid,buid,pGroupid])

///.................on change to handle type id (produtct).......................

const handleTypeId=(e)=>{
  const{name,value}=e.target;
  const selectProTypeId=value;
  console.log("selected productType",selectProTypeId)
  setPTypeid(selectProTypeId)
}

//..................handle inputs..................................................

const handleInput=(e)=>{
const {name,value}=e.target;
setInput({...input,[name]:value})

}

// bussiness input for one bussiness unit..........

// useEffect(()=>{
//   if(bussinesses.length===1){
//     setBuid(bussinesses[0]?.buid)
//     console.log("selected bussiness unit d for product sku",bussinesses[0]?.buid)
//   }
// },[bussinesses])


//Form validation...............................................................................

const formValidation=()=>{
  let temp={};
  if(!input.product.trim()) temp.product="Product Sku should define";
  if(!input.description.trim()) temp.description="Description required"

  setErrors(temp);
  return Object.keys(temp).length===0;
}

//...........createe product sku.....................................................

const createPSKU= async(e)=>{
    e.preventDefault();
    if(!formValidation()){
      setShowPrompt(true);
      return;
    }

  try {

    const pskuResponse= await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/productgroup/${pGroupid}/product_type/${pTypeid}/product_sku`,input,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    toast.success("product sku created sucessfully")
    
  } catch (error) {
    toast.error("error in sku define")
    console.log("error in sku define",error?.response?.data)
    
  }

}
  return (
    <div>

    <Catalogue/>
  <form className='productGroupForm' ref={containerRef} onKeyDown={handleKeyDown}>

    <label className='catalogue-enterprise'>Enterprise- {ename}</label> <br></br> <br></br>

    {/* <select className='value-name' onChange={handleBussinessValue} value={buid}>
    {bussinesses.length>1 &&(
      
        <option>----Choode Bussiness Unit-----</option>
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

    {
      pGroups &&(
        <select className='value-name' onChange={handleGroupId}>
          <option>--Choose Product groups-------</option>
          {pGroups.map((p)=>(
            <option  key={p.id} value={p.pid}>{p.product}</option>
          ))}
        </select>
      )
    } <br></br>  <br></br>

    {
      pTypes &&(
        <select className='value-name' onChange={handleTypeId}>
          <option>---Product Type---</option>
          {
            pTypes.map((pt)=>(
              <option key={pt.id} value={pt.pid}>{pt.product}</option>
            ))
          }
        </select>
      )
    } <br></br> <br></br>
  
    {errors && <p className='error-productSku'>{errors.product}</p>}
    <input placeholder='product sku' name='product' className='value-name' onChange={handleInput}></input> <br></br> <br></br>
  
     {errors && <p className='error-productSku'>{errors.description}</p>}
     <input placeholder='Description' name='description' className='value-name' onChange={handleInput}></input> <br></br> <br></br>

    <button id='createP' onClick={createPSKU}>Create</button>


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

export default ProductSkv