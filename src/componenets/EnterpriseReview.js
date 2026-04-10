import React from 'react'
import { useEffect,useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from "react-toastify";
import './EnterpriseReview.css'
import Main from './Main'
import useFormNavigation from '../hooks/useFormNavigation';

const EnterpriseReview = () => {

const [enterprise,setEnterprise]=useState({})
const[showEnterprise,setShowEnterprise]=useState(false)
const[eid,SetEid]=useState(null)

const [aid,setAid]=useState(null)
const[address,setAdrress]=useState([])
const[selectAddress,SetSelectAddress]=useState({})


const[isdvalue,SetIsdvalue]=useState([])
const [activeInp,SetActiveInp]=useState([])
const[updateData,setUpdateData]=useState([])

const [clearMode, setClearMode] = useState(false);

const navigate=useNavigate();
const token=localStorage.getItem("token")

const serverUrl = sessionStorage.getItem("serverUrl");

const{conatinerRef,handleKeyDown}=useFormNavigation();

// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

// const serverUrl = localStorage.getItem("serverUrl");



////// fetch isd api.................................................................

useEffect(()=>{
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
    console.log("error in isd fetching:",err?.response.data)
    toast.error("error in ids fetching")
  })
},[])




useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=isactive/values`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    .then((response)=>{
       const avalue=Array.isArray(response.data)? response.data: response.data.codeValues|| []
       SetActiveInp(avalue)
    })
    .catch((err)=>{
        console.log("errror in active fetching",err?.response.data)
        toast.error("error in active fetching")
    })
},[])



// ......enterprise fetching.......................................................

useEffect(() => {

  axios.get(`${serverUrl}/enterprises`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  .then((response) => {
    console.log("Enterprise response:", response.data);

    const arr = Array.isArray(response.data) ? response.data : [response.data];
    setEnterprise(arr[0] || {}); 
    SetEid(arr[0]?.eid);  // ✅ This will now work
  })
  .catch((err) => {
    console.log("error in enterprise get:", err?.response?.data);
    toast.success("enterprise get");
  });
}, []);


////..............handle input...........................................

const handleInput=(e)=>{

let value = e.target.value;
  if (e.target.name === "active") {
    value = value === "true";  // converts string "true"/"false" to boolean
  }
 
  const updatedInput = { ...enterprise, [e.target.name]: value };
    setEnterprise(updatedInput);
    console.log(updatedInput)
    localStorage.setItem("enterprisedata", JSON.stringify(updatedInput)); // ✅ Save latest input
};

  



/// adress fetching...............................

useEffect(()=>{
  axios.get(`${serverUrl}/addresses`,{
    headers:{
      Authorization:`Bearer ${token}`
    } })
    .then((response=>{
        console.log("Adress response:", response.data);

        const arr = Array.isArray(response.data) ? response.data : [response.data];
        setAdrress(arr);   // ✅ STORE SINGLE OBJECT

  }))
  .catch((err)=>{
    toast.success("address  get")
    console.log("error in address get")
  })
 
  
},[])

// ........address get.......................................
useEffect(() => {
  console.log("enterpriseId", eid);

  if (!enterprise?.addressId || address.length === 0) {
    return;
  }

  const addId = enterprise.addressId;
  console.log("addressId in enterprise", addId);
  setAid(addId)


  const saddress = address.find(a => a.id === addId);

  SetSelectAddress(saddress || {}); // ✅ prevent undefined crash

  console.log("selected address", saddress);
}, [eid, address]);



// ...........onChange address input..................

// 
const handleAddressInput=(e)=>{
  const{name,value}=e.target;
  SetSelectAddress({...selectAddress,[name]:value})
}



// .................update address and enterprise.......................

const saveEnterprise= async(e)=>{
  e.preventDefault();

  try {
    
    const eResponse= await axios.put(`${serverUrl}/enterprises/${eid}`,enterprise,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    toast.success("enterprise updated")
  

    ///.........update address if present........................................................

      let addressIdToLink;
      if(selectAddress?.id){
                  const aResponse=await axios.put(`${serverUrl}/addresses/${aid}`,selectAddress,{
          headers:{
            Authorization:`Bearer ${token}`
          }
        })
        toast.success("addresss updated")
        addressIdToLink = aResponse.data.id;
   
        }
      else{
        const newAdResponse= await axios.post(`${serverUrl}/addresses`,selectAddress,{
                    headers:{
                    Authorization:`Bearer ${token}`
                    }
                })
                
                console.log("Creating new address → sending:", selectAddress);
                toast.success("new addresss created...")
                addressIdToLink = newAdResponse.data.id;
      }
   


  

            const linkedata={
             "addressId":addressIdToLink,
              "entity":"Enterprise",
              "entityId":eResponse?.data?.eid
           }



             const linkResponse= await axios.put(`${serverUrl}/addresses/link`,linkedata,{
                      headers:{
                           Authorization: `Bearer ${token}`
                        }
                     })

                    toast.success("address linked successfuly")


                                
                            setEnterprise({
                                        name: "",
                                        description: "",
                                        industry: "",
                                        legalFormEnum: "",
                                        registrationNumber: "",
                                        website: "",
                                        email: "",
                                        phoneNumber: "",
                                      });
                                      SetSelectAddress({});
                                      localStorage.removeItem("enterprisedata")
                                      navigate('/enterprise');
           } catch (error) {
              
          }

}
  return (
    <div>
      <Main/>
   <div className='reviewDivEnterprise' ref={conatinerRef} onKeyDown={handleKeyDown}>


    <form className='enterpriseForm-review'>

         

        <label className='name-enterprise-review' style={{fontWeight:"bold"}}>Enterprise:</label>
        <input className='input-enterprise-review' name='name' onChange={handleInput} value={enterprise.name || ""}></input> <br></br>

        <label className='name-enterprise-review' style={{fontWeight:"bold"}}>Description:</label>
        <input className='input-enterprise-review' name='description'  onChange={handleInput} value={enterprise.description || ""}></input> <br></br>

        <label className='name-enterprise-review' style={{fontWeight:"bold"}}>Industry:</label>
        <input className='input-enterprise-review' name='industry'  onChange={handleInput} value={enterprise.industry || ""}></input> <br></br>

        <label className='name-enterprise-review' style={{fontWeight:"bold"}}>Contact-Email:</label>
        <input className='input-enterprise-review' name='contactEmail'  onChange={handleInput} value={enterprise.contactEmail || ""}></input> <br></br>

               <label className='name-enterprise-review' style={{fontWeight:"bold"}}>ISD-Code:</label>  <br></br>

            {
              isdvalue && (
                
                 

                          <select name="isdCode" className='input-enterprise-review' onChange={handleInput} value={enterprise.isdCode || ""} style={{  height: "40px" }}>
                              <option value="" className='input-enterprise-review'>-- Select ISD Code --</option>
                              {isdvalue.map((d) => (
                                <option key={d.id} value={d.storeValue} style={{fontWeight:"bold"}} className='input-bussiness'>{d.codeValue}</option>
                              ))}
                            </select>
                
              )
            }

        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        <label className='name-enterprise-review' style={{fontWeight:"bold"}}>Contact Number:</label>
        <input className='input-enterprise-review' name='contactPhone' value={enterprise.contactPhone || ""} onChange={handleInput}></input> <br></br>


       
            {
              activeInp && (
                <div>
                  <label className='name-enterprise-review' style={{fontWeight:"bold"}}>IsActive:</label> <br></br>

                  <select name='active' className='input-enterprise-review' value={enterprise.active ?? ""} onChange={handleInput} style={{ height: "40px" }}>

                    <option >-- Select Active  --</option>

                    {
                      activeInp.map((act)=>(
                        <option key={act.id} value={act.storeValue}>
                          {act.codeValue}
                        </option>
                      ))
                    }

                  </select>
                </div>
              )
            }
   
        <button onClick={saveEnterprise} id='updateEnterprise'>Update</button>

      </form>



      <form className='addressFormReviewEnterprise'>


        <label className='names-bussiness' style={{fontWeight:"bold"}}>Door Number</label>
        <input className='input-address' name='doorNumber' value={selectAddress.doorNumber || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>Building Name</label>
        <input className='input-address' name='buildingName' value={selectAddress.buildingName || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>Street</label>
        <input className='input-address' name='street' value={selectAddress.street || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>Locality</label>
        <input className='input-address' name='locality' value={selectAddress.locality || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>Area</label>
        <input className='input-address' name='area' value={selectAddress.area || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>City</label>
        <input className='input-address' name='city' value={selectAddress.city || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>State</label>
        <input className='input-address' name='state' value={selectAddress.state || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>Country</label>
        <input className='input-address' name='country' value={selectAddress.country || ""} onChange={handleAddressInput}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold"}}>Zip-Code</label>
        <input className='input-address' name='zipCode'value={selectAddress.zipCode || ""} onChange={handleAddressInput}></input>

       </form>






      </div>
    </div>
  )
}

export default EnterpriseReview