import React, { use } from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import './ContactReview.css'
import LeadDashNav from '../LeadDashNav';
import { useSelector } from "react-redux";

const ContactReview = () => {



const token=sessionStorage.getItem("token")

// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")
const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;

const [addresses, setAddresses] = useState([]);
const [address,setAddress]=useState({})
const [aid,setAid]=useState(null)

const [gender,setGender]=useState([])
const[qualification,setQualification]=useState([])

 
const[isdvalue,setIsdvalue]=useState([])
const [activeInp,setActiveInp]=useState([])

const[showEmployee,setShowEmployee]=useState(false)

const[empId,setEmpId]=useState("")
const[selectEmployee,setSelectEmployee]=useState({})
const[employees,setEmployees]=useState([])

const[updateData,setUpdateData]=useState([])

const [showForm,setShowForm]=useState(false)

const navigate=useNavigate();


const [enterprise,SetEnterprise]=useState({})
const [eid,setEid]=useState("")
const[ename,setEname]=useState("")    

const[bussiness,setBussiness]=useState([])
const[bname,setBname]=useState("")
const[buid,setBuid]=useState("")

const[contacts,setContacts]=useState([])
const[selectedContact,setSelectedContact]=useState({})
const[cuid,setCuid]=useState("")
const[showContact,setShowContact]=useState(false)
const[showForms,setShowForms]=useState(false)

const[searchTerm,setSearchTerm]=useState("")
const [showDropdown, setShowDropdown] = useState(false);



//..........enterprise fetch....................................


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


//...........busssiness unit fetch..........................................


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
           setBussiness(bvalue)
           setBuid(bvalue[0]?.buid)
           console.log("busssiness unit in in contcat review",bvalue[0]?.buid)
            setShowForm(true)
           console.log("bussiness units",bvalue)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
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
        setIsdvalue(Array.isArray(response.data)?response.data:response.data.codeValues)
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
       setActiveInp(avalue)
    })
    .catch((err)=>{
        console.log("errror in active fetching",err?.response.data)
        toast.error("error in active fetching")
    })
},[])

//////////gender and qulaification fech......................................


useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=gender/values`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const values=Array.isArray(response.data)? response.data: response.data.codeValues || []
        setGender(values)
    })
    .catch((err)=>{
        console.log("errors",err?.response?.data)
        toast.error("error in gender fetching")
    })
},[])



//............gt select bussiness id,,,,,,,

const handleBussinessId =(e)=>{
const{name,value}=e.target;
const selectBussinessId=value
console.log("selected bussiness buid",selectBussinessId)
setBuid(selectBussinessId)
}


// bussiness unit for one bussiness unit............

useEffect(()=>{
    if(bussiness.length===1){
        setBuid(bussiness[0]?.buid)
        console.log("selected bussiness unit id for contcat review",bussiness[0].buid)
    }
},[bussiness])
///........fetch contacts under te region.....................................

useEffect(()=>{
    
    if(!eid || !buid) return;

    const fetchContact=async()=>{

        try {
            
          const contactResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/customer_contact`,{
            headers:{
                Authorization:`Bearer ${token}`
            }
          })
          setContacts(contactResponse.data)
          console.log("full contacts",contactResponse.data)
          toast.success("conatcts fetched sucessfully")
          setShowContact(true)

        } catch (error) {
            toast.error("error in contacts fetch...")
            console.log("error in contact fetch",error?.response?.data)
        }

    }
fetchContact();
},[eid,buid])


/// fetch filter contact name...........................................

const filteredContacts = contacts.filter((c) => {
  const fullName = `${c.first_name || ""} ${c.last_name || ""}`;
  return fullName.toLowerCase().includes(searchTerm.toLowerCase());
});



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


//..........onchange to select contact..................................

const handleSelectContact=(contact)=>{

     const fullName = `${contact.first_name} ${contact.last_name}`;

    setSearchTerm(fullName);        // show selected name
    setCuid(contact.custId);        // store id
    setSelectedContact(contact);    // store full object
    setShowForms(true);
    // const{name,value}=e.target;
    // const selContactId=value
    // setCuid(selContactId)
    console.log("selected contactId",contact.custId)

    // const selectContact=contacts.find(c=>c.custId===selContactId)
    // setSelectedContact(selectContact)
    setShowForms(true)
    // console.log("seelcted contact",selectContact)

    const addressObject=contact.address_id;
    console.log("addressId",addressObject)

            
        if(addressObject){
        const selectAddress=addresses.find(a=>a.id===addressObject);
            console.log("address of select contact",selectAddress)
            setAddress(selectAddress) // contain addressss of contact
            setAid(addressObject)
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


const handleAddress=(e)=>{
    const{name,value}=e.target;
    setAddress({...address,[name]:value})
}

const handleContact=(e)=>{
    const{name,value}=e.target;
    console.log("updated value",name,value);
    setSelectedContact({...selectedContact,[name]:value})
}


//...........update and link..............................

const update= async(e)=>{
    e.preventDefault();
    try {
    
        const contactResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/customer/${cuid}`,selectedContact,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

        toast.success("contact updated....")


        let addressLink=null;
        const hasAddressData = Object.values(address).some( val => typeof val === "string" && val.trim() !== "");
        console.log("Address before save:", address);
        if(address?.id){
            const addressResponse= await axios.put(`${serverUrl}/addresses/${aid}`,address,{
                headers:{
                    Authorization:`Bearer ${token}`
                }

            })
            addressLink=addressResponse.data.id;
            toast.success("addresss updated")
        } else if(hasAddressData){
            const newAddResoponse= await axios.post(`${serverUrl}/addresses`,address,{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            addressLink=newAddResoponse.data.id
            toast.success("new address createdd")
        } else{
            toast.error("address not added")
        }
       

        if(addressLink){

        
        const linkedData={
            "addressId":addressLink,
            "entityId":cuid,
            "entity":"Customer"
        }

        const linkResponse= await axios.put(`${serverUrl}/addresses/link`,linkedData,{
                headers:{
                  Authorization: `Bearer ${token}`
                }
              })

              toast.success("address linked successfuly")

              // Clear form
              setSelectedContact({});
              setCuid(null);
              setAddress({});
              setAid(null);
              navigate('/contact')  
        }
        else{
            toast.warning("nothing to link")
        }
    } catch (error) {
        console.log("error in updating",error?.response?.data)
        toast.error("error in updating and address linking")
    }
}
  return (
    <div>
             <LeadDashNav/>   
    {/* <select className='bussi-drop' onChange={handleBussinessId} value={buid}>
      {
        bussiness.length>1 && showForm &&(
           
                <option>-----Select BussinessUnit------------</option>
        )}
       
         {  bussiness.map((bu)=>(
                 <option key={bu.id} value={bu.buid}>{bu.name}</option>
             ))
         }
     </select> */}

     {
        bussiness.length>0 &&(
            <input className='bussi-drop' value={bussiness[0]?.name} readOnly></input>
        )
     }
        
     


     <input type='text' className='search-contact' placeholder="Search contact..." value={searchTerm} 
        
        onChange={(e)=>{setSearchTerm(e.target.value); setShowDropdown(true)}} 
        onFocus={() => setShowDropdown(true)}
        onBlur={() => setShowDropdown(false)}></input>

     {showDropdown && (
     <div className="Customer-name-dropdown">

        {filteredContacts.map((c) => (

         <div  key={c.custId}  className="Customer-name-dropdown-value"  onMouseDown={() => handleSelectContact(c)}>
         {c.first_name} {c.last_name}
    
      </div>
    ))}
  </div>
)}

    {/* {
        contacts && showContact &&(
            <select className='contact-drop' onChange={handleConatctId}>
                <option>-----------Select Customer-----------</option>
                {
                    contacts.map((cus)=>(
                        <option value={cus.custId}> {cus.first_name} {cus.last_name}</option>
                    ))
                }
            </select>
        )
    }
  */}
  {
    showForms && selectedContact &&(
       
        <div className='reviewDivContact'>
 
        <form className='ReviewFormContact'>
          
        <label className='name-contact'>FirstName</label>
        <input className='input-contact' name='first_name' value={selectedContact?.first_name || ""} onChange={handleContact}></input> <br></br>

         
         <label className='name-contact'>LastName</label>
        <input className='input-contact' name='last_name' value={selectedContact?.last_name || ""} onChange={handleContact}></input> <br></br>

        <label className='name-contact'> Gender</label>
         {gender && (
            <select className='input-contact'  name='gender' onChange={handleContact} value={selectedContact.gender || ""}>
                <option>-----Select Gender----</option>
                {
                    gender.map((g)=>(
                        <option key={g.id} value={g.storeValue}>{g.codeValue}</option>
                    ))
                }
            </select>
        )} <br></br> <br></br>
        {/* <input className='input-bussiness' name='gender'  value={selectedContact?.gender || ""} onChange={handleContact}></input> <br></br> */}

        <label className='name-contact'>Date-of-Birth</label>
        <input className='input-contact' name='date_of_birth' value={selectedContact?.date_of_birth || ""} onChange={handleContact}></input> <br></br> <br></br>


       {
        isdvalue && (
          <div>
            {/* <label className='name-bussiness'>ISD-Code</label> */}

            <select name="isd_code"   className='input-contact'  value={String(selectedContact?.isd_code ?? "")} onChange={handleContact}>
               <option value="">-- Select ISD Code --</option>
              {isdvalue.map((d)=>(
                <option key={d.id}  value={d.storeValue}>
                  {d.codeValue}</option>
              ))}
            </select>
          </div>
        )
       }

        <label className='name-contact'>Phone</label>
        <input className='input-contact' name='phone' value={selectedContact?.phone || ""} onChange={handleContact}></input> <br></br>

        <label className='name-contact'>E-mail</label>
        <input className='input-contact' name='email'  value={selectedContact?.email || ""} onChange={handleContact}></input> <br></br>

        <label className='name-contact'>Created Time</label>
        <input className='input-contact' name='created_at'  value={selectedContact?.created_at || ""} readOnly></input> <br></br> <br></br>


        

        



        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}


       
         {/* <label className='name-bussiness'>Is Active</label> */}
            {
                activeInp &&(
                <select name='_active' className='input-bussiness' value={String(selectedContact?._active || "")} onChange={handleContact}>
                    <option>----Select-------</option>
                    {
                    activeInp.map((act)=>(
                        <option value={act.storeValue} key={act.id}>{act?.codeValue}</option>
                    ))
                    }
                </select>
                )
            } <br></br>


         <button onClick={update} id='updateContact' >Update</button> 

         

        </form> 

       <form className='addressFormReviewC'>


        <label className='address-contact'>Door Number</label>
        <input className='input-address-contact' name='doorNumber' value={address.doorNumber || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>Building Name</label>
        <input className='input-address-contact' name='buildingName' value={address.buildingName || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>Street</label>
        <input className='input-address-contact' name='street' value={address.street || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>Locality</label>
        <input className='input-address-contact' name='locality' value={address.locality || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>Area</label>
        <input className='input-address-contact' name='area' value={address.area || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>City</label>
        <input className='input-address-contact' name='city' value={address.city || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>State</label>
        <input className='input-address-contact' name='state' value={address.state || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>Country</label>
        <input className='input-address-contact' name='country' value={address.country || ""} onChange={handleAddress}></input> <br></br>

        <label className='address-contact'>Zip-Code</label>
        <input className='input-address-contact' name='zipCode'value={address.zipCode || ""} onChange={handleAddress}></input> <br></br>

       </form>

   </div>
    )
  }


    </div>
  )
}

export default ContactReview