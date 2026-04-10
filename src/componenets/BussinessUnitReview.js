import axios from 'axios'
import { toast } from "react-toastify";
import React, {  use, useEffect, useState } from 'react'
import './BussinessUnitReview.css'
import { useNavigate } from 'react-router-dom'
import { jwtDecode } from 'jwt-decode'
import Main from './Main';
import useFormNavigation from '../hooks/useFormNavigation'
const BussinessUnitReview = () => {

const navigate=useNavigate();


const token=sessionStorage.getItem('token')
  if (token) {
  const decoded = jwtDecode(token);
  console.log("Roles:", decoded.roles);
  console.log("Logged in user:", decoded.sub);
   }


// const serverUrl=localStorage.getItem("serverUrl")

const[enterprise,SetEnterprise]=useState([])
const [eid,SetEid]=useState(null)
const [ename,setEname]=useState("")
const [bussinessunit,setBussinessunit]=useState([])
const [data,setData]=useState({})
const [addresses, setAddresses] = useState([]);
const [address,setAddress]=useState({})
const [aid,setAid]=useState(null)
// const [selectedId,setSelectedId]=useState(null)
// const[selectObject,setSelectedObject]=useState([])

const [buid,setBuid]=useState(null)  // to store buidd...............
const [selectbuid,setSelectBuid]=useState([])   // to store bussiness object...............
 
const[isd,setIsd]=useState([])
const [active,setActive]=useState([])
const[updateData,setUpdateData]=useState([])

  const [showForm,setShowForm]=useState(false)

// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")
const{containerRef,handleKeyDown}=useFormNavigation();

// const[eid,setEid]=useState(null)




// ...enterprise get..........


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




// bussiness unit fetching..................................................
// const enterprise=JSON.parse(localStorage.getItem("enterprisedata"))

    
useEffect(()=>{

  //  const eid = enterprise[0]?.eid;
  // if (!eid) return;
  // setEid(eid);  
   
    axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits`,{
    headers:{
        Authorization: `Bearer ${token}`
    }
 })

 .then((response)=>{
    setBussinessunit(Array.isArray(response.data)? response.data:[response.data])

 })
 .catch((err)=>{
    console.log("error",err?.response?.data)
 })

},[eid])





//   isd fetching...............................................................

useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=isd/values`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    .then((response)=>{
        setIsd(Array.isArray(response.data)?response.data:response.data.codeValues)
    })

    .catch((err)=>{
        console.log("errir in isd getting",err?.response?.data)
    })
},[])



//  is active fetching............................................................

useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=isactive/values`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    .then((response)=>{
       const avalue=Array.isArray(response.data)? response.data: response.data.codeValues|| []
       setActive(avalue)
    })
    .catch((err)=>{
        console.log("errror in active fetching",err?.response.data)
        toast.error("error in active fetching")
    })
},[])



// ..handle values..........................

const handleValues =(e)=>{
    const {name,value}=e.target;

    const selectedId=value;
    const selectObject=bussinessunit.find(bu=>bu.buid===selectedId)
    setSelectBuid(selectObject)   //contain buusienss object
    console.log(selectObject)
    const bussinessId=selectObject.buid;  //contain buusienss object  id....
    
    setBuid(bussinessId)
    console.log("bussinesss id",bussinessId)

    const selectAddressId=selectObject.addressId   //..........contain address object  id...
    console.log("addressid",selectAddressId)
    // const selectAddress=address.find(ad=>ad.id===selectAddressId)
    // setAddress(selectAddress)  
    // console.log("addreess",selectAddress)

  setShowForm(true);

  if (selectAddressId) {
  const AddressObj = addresses.find(ad => ad.id === selectAddressId);  //contain address object of curent
  
  setAddress(AddressObj)
  console.log("address current",AddressObj)

  setAid(selectAddressId)
    console.log("addressid",selectAddressId)
}
else{
  setAddress({
    doorNumber: "",
    buildingName: "",
    street: "",
    locality: "",
    area: "",
    city: "",
    state: "",
    country: "",
    zipCode: ""
  })
}

}



// fetch addres.....................................................

useEffect(()=>{
    axios.get(`${serverUrl}/addresses`,{
           headers:{
            Authorization: `Bearer ${token}`
           }
         })
          .then((response)=>{
        setAddresses(Array.isArray(response.data)? response.data:[response.data] )
    })
    .catch((err)=>{
        console.log("error in gettin addresss",err?.response?.data)
    })
},[])







// handling updatinted values/onchange............................................

const handleUpdate =(e)=>{
const {name,value}=e.target

if(selectbuid.hasOwnProperty(name)){
    setSelectBuid(prev=>({...prev,[name]:value}))
}

if(address.hasOwnProperty(name)){
    setAddress(prev=>({...prev,[name]:value}))
}

setUpdateData(prev=>({...prev,[name]:value}))

}


//   update bussinesss unit and addressss.....................................................


const update = async(e)=>{
e.preventDefault();

try {
  
   
        const buResponse= await  axios.put
        (`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}`,selectbuid,{
               headers:{
                      Authorization:`Bearer ${token}`
                    }
             })
                
                      
            toast.success("bussiness unit updated sucessfully")
                
// ////////   if  adresss already present  /////........................................................
         
            let addressIdToLink;
            if(address?.id){
              const adResponse= await axios.put(`${serverUrl}/addresses/${aid}`,address,{
                    headers:{
                    Authorization:`Bearer ${token}`
                    }
                })
                
                 
                  toast.success("addresss unit updated sucessfully")
                  addressIdToLink = adResponse.data.id;
              
              } else{

              const newAdResponse= await axios.post(`${serverUrl}/addresses`,address,{
                    headers:{
                    Authorization:`Bearer ${token}`
                    }
                })
                
                toast.success("new addresss created...")
                addressIdToLink = newAdResponse.data.id;
              }
               

              //  link te addresss to the bu...
               
              const linkedata={
                "addressId":addressIdToLink,
                "entityId":buid,
                "entity":"BussinessUnit"
              }
 
              const linkResponse= await axios.put(`${serverUrl}/addresses/link`,linkedata,{
                headers:{
                  Authorization: `Bearer ${token}`
                }
              })

              toast.success("address linked successfuly")

              // Clear form
              setSelectBuid({});
              setBuid(null);
              setAddress({});
              setAid(null);
              navigate('/bussinessunit')  

} catch (error) {
  toast.error("error in updation")
  console.log("error in updation.",error?.response?.data || error.message)
}



}





  return (
    <div ref={containerRef} onKeyDown={handleKeyDown}>
      <Main/>
  
  {
    bussinessunit && (
     <select onChange={handleValues} name="name" className='bussinessUnit-drop'>
        <option>---Select Bussinesss Unit----</option>
        {
            bussinessunit.map((bu)=>(
                <option value={bu.buid}  key={bu.id}>{bu.name}</option>
            ))
        }
    </select>

    )

    
  }

  {
    showForm && bussinessunit&&(
        <div className='reviewDiv'>
 
        <form className='defineFormReview'>
          
            <label className='name-bussiness-review'>Bussiness Unit Name</label>
        <input className='input-bussiness-review' name='name'  value={selectbuid?.name || ""}  onChange={handleUpdate}></input> <br></br>

        <label className='name-bussiness-review'>Description</label>
        <input className='input-bussiness-review' name='description'   value={selectbuid?.description || ""}  onChange={handleUpdate}></input> <br></br>

        <label className='name-bussiness-review'>Industry</label>
        <input className='input-bussiness-review' name='industry'  value={selectbuid?.industry || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussiness-review'>Contact-Email</label>
        <input className='input-bussiness-review' name='contactEmail'  value={selectbuid?.contactEmail || ""} onChange={handleUpdate}></input> <br></br>

        
       {
        isd && (
          <div>
            <label className='name-bussiness-review'>ISD-Code</label>

            <select name="isdCode"   className='input-bussiness-review'  value={selectbuid?.isdCode || ""}  onChange={handleUpdate}>
               <option value="">-- Select ISD Code --</option>
              {isd.map((d)=>(
                <option key={d.id} value={d.storeValue} >
                  {d.codeValue}</option>
              ))}
            </select>
          </div>
        )
       }


        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        <label className='name-bussiness-review'  >Contact Number</label>
        <input className='input-bussiness-review' name='contactPhone' value={selectbuid?.contactPhone || ""} onChange={handleUpdate} ></input> <br></br>

       
         <label className='name-bussiness-review'>Is Active</label>
            {
                active &&(
                <select name='active' className='input-bussiness-review' value={selectbuid?.active} onChange={handleUpdate}>
                    <option>----Select-------</option>
                    {
                    active.map((act)=>(
                        <option value={act.storeValue} key={act.id}>{act.codeValue}</option>
                    ))
                    }
                </select>
                )
            } <br></br>


         <button onClick={update} id='update-bussinessUnit' >Update</button> 

         

        </form> 

       <form className='addressFormReview'>


        <label className='name-bussinessA-review'>Door Number</label>
        <input className='input-address-bussiness' name='doorNumber' value={address.doorNumber || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>Building Name</label>
        <input className='input-address-bussiness' name='buildingName' value={address.buildingName || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>Street</label>
        <input className='input-address-bussiness' name='street' value={address.street || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>Locality</label>
        <input className='input-address-bussiness' name='locality' value={address.locality || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>Area</label>
        <input className='input-address-bussiness' name='area' value={address.area || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>City</label>
        <input className='input-address-bussiness' name='city' value={address.city || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>State</label>
        <input className='input-address-bussiness' name='state' value={address.state || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>Country</label>
        <input className='input-address-bussiness' name='country' value={address.country || ""} onChange={handleUpdate}></input> <br></br>

        <label className='name-bussinessA-review'>Zip-Code</label>
        <input className='input-address-bussiness' name='zipCode'value={address.zipCode || ""} onChange={handleUpdate}></input>

       </form>

   </div>
    )
  }
   
 

    
       
        




    </div>
  )
}

export default BussinessUnitReview