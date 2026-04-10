import React from 'react'
import  { useState,useEffect } from 'react'
import axios from 'axios'
import { useLocation } from "react-router-dom";
import { useNavigate } from 'react-router-dom'
import './Contact.css';
import LeadDashNav from '../LeadDashNav';
import useFormNavigation from '../../hooks/useFormNavigation';
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const Contact = () => {

const token=sessionStorage.getItem("token")
// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const {containerRef,handleKeyDown}=useFormNavigation();


const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;


const navigate=useNavigate();
const location = useLocation();

const [isdvalue,SetIsdvalue]=useState([]) 
const [gender,setGender]=useState([])


const[input,setInput]=useState({
  first_name: "",
  last_name: "",
  gender: "",
  date_of_birth: "",
  isd_code: "",
  phone: "",
  email: "",
  experience: ""
});

const[data,setData]=useState([])

const [enterprise,SetEnterprise]=useState({})
const [eid,setEid]=useState("")
const[ename,setEname]=useState("")

const[bussiness,setBussiness]=useState([])
const[buid,setBuid]=useState("")

const[errors,setErrors]=useState({})
const [address,setAddress] = useState(null)
const[showPrompt,setShowPrompt]=useState(false)

useEffect(() => {

  if (location?.state?.contactData) {
    setInput(location.state.contactData);
  }

  if (location?.state?.buid) {
    setBuid(location.state.buid);
  }

  if (location?.state?.addressData) {
    setAddress(location.state.addressData);
  }

  window.history.replaceState({}, document.title);

}, [location]);

// ......enterprise fetching.......................................................

 useEffect(()=>{

  if(!token) return;
   
  axios.get(`${serverUrl}/enterprises`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    const value=Array.isArray(response.data)?response.data:[response.data]
    console.log("enterprise",value)
    SetEnterprise(value)
    const name=value[0]?.name;
    console.log("enterprise name",name)
    setEname(name)
    setEid(value[0]?.eid)
  })
  .catch((err)=>{
    console.log("error in enterprise get",err?.response?.data)
    toast.error("error in entrprise get")
  })

 },[token])

//................................bussines unit fetch............................
// useEffect(()=>{
  
//   const bdata=JSON.parse(localStorage.getItem("bussinessunit"))
//   setBussiness(bdata)
//   console.log("bussiness units",bdata)



// },[])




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
           console.log("bussiness units",bvalue)
           console.log("bussiness unit in in contact",bvalue[0]?.buid)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
        })

},[eid])

//.........bussiness buid get..................

// const handleBussinesId=(e)=>{
//     const{name,value}=e.target;
//     const bussId=value
//     console.log("selected bussiness buid",bussId)
//     setBuid(bussId)
 
// }


// bussiness unit buid for one bussiness unit.........

// useEffect(()=>{
//   if(bussiness.length===1){
//     setBuid(bussiness[0]?.buid)
//     console.log("selected bussiness unit for conatct create",bussiness[0].buid)
//   }
// },[bussiness])

//....................isd values fetch........................................................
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


//..gender feching.............................................................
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

//.......handle input......................
const handleInput = (e) => {
  const { name, value } = e.target;

  setInput(prev => ({
    ...prev,
    [name]: value
  }));
};


const validateForm = () => {
  let temp = {};

  

  if (!input.first_name?.trim()) temp.first_name = "First Name is required";
  if(!input.last_name?.trim()) temp.last_name="Last name required";

  if (!input.gender) temp.gender = "Gender is required";

  if (!input.date_of_birth) temp.date_of_birth = "Date of birth is required";

  if (!input.isd_code) temp.isd_code = "ISD code is required";

  if (!input.phone) {
    temp.phone = "Phone number is required";
  } else if (!/^[0-9]{6,15}$/.test(input.phone)) {
    temp.phone = "Invalid phone number";
  }

  if (!input.email) {
    temp.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(input.email)) {
    temp.email = "Invalid email format";
  }

  

  // if (!input.experience) {
  //   temp.experience = "Experience is required";
  // } 

  setErrors(temp);

  return Object.keys(temp).length === 0;
};


//........save Employee....................................

const saveContact=async(e)=>{
 e.preventDefault();
  if(!validateForm()){
    // alert("fill all fields correctly")
    setShowPrompt(true)
    return;
  }
   

  console.log("address of customer",address)


 
    try {
    //...........contact saved.............................................................    



    let contactResponse;
     if (input?.custId) {
          console.log("contcat already exists:", input.custId);
          contactResponse = { data: input };
        } 

    else{

   
        contactResponse=await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/customer_contact`,input,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
        toast.success("Contact created successfully");
         setInput(contactResponse.data);   // ⭐ important
        console.log("contact saved")
     } 


    //......if need to save addres?.........................................
    if(!address){
      if(window.confirm("Need to add address now?")){
        navigate('/contact/address',{
          state:{
            contactData: contactResponse.data,
            buid: buid
          }
        })
        return
      }
    }
   
    let addressResponse=null;

    if(address){
        addressResponse= await axios.post(`${serverUrl}/addresses`,address,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
        toast.success("address added sucessfully")
    } 
     else{
          toast.error("address not found")
        }

    if(addressResponse){
          const aid=addressResponse.data.id
          const custId=contactResponse.data.custId
          console.log("addressId",aid)
          console.log("employeeId",custId)

          if(!aid || !custId){
            console.log("misssing id for link")
          }

          const linkAddress={
            "addressId":aid,
            "entity":"Customer",
            "entityId":custId
          }

           await axios.put(`${serverUrl}/addresses/link`,linkAddress,{
                headers:{
                  Authorization: `Bearer ${token}`
                }
              })
              console.log("address linked successfully")
              toast.success("address linked sucessfully")


      }
      

        setInput({});
        setBuid("");
 
       console.log("Cleared BU and address data from localStorage and form");
    

    } catch (error) {
        console.log("error in saving",error?.response?.data)
        if(error?.response?.status===409){
          setErrors(prev=>({
            ...prev,email:"Email already exists"
          }))
          toast.warning("email already exists")
        }
        toast.error("error in saving contact and address")
        
    }
}

  return (
    <div ref={containerRef} onKeyDown={handleKeyDown}>

       <LeadDashNav/>   
 <h1></h1>
 {/* <LeadDashNav/> */}
 
    <div className='panel' >
      <button id='contactId' >Contact</button>
       <button id='addresIdOfContact' onClick={()=>{navigate('/contact/address',{
        state:{
          contactData:input,
          buid:buid,
          addressData:address
        }
       })}}>Address</button>
    </div> <br></br>
       

 <form className='contactForm' >


       <label className='enterprise-name'>Enterprise: {ename}</label> 

     {/* {errors.buid &&<p className='error-contact'>{errors.buid}</p>} */}

    <label className="label-contact">Business Unit</label> <br></br>
     {
      bussiness.length>0 &&(
        <input className='input-contact' value={bussiness[0]?.name}></input>
      )
     }

      {/* <select className='input-contact' onChange={handleBussinesId} value={buid || ""}>
     {
         bussiness.length >1 &&(
           
                <option>----Select Bussiness Unit--------</option>
            )}
               
            {
               bussiness.map((bu)=>(
               <option key={bu.id} value={bu.buid} placeholder="bussiness unit">{bu.name}</option>
              ))
              }
         </select>
         */}
     
  
        {/* <label className='name-enterprise'>Enterprise</label> */}
        {errors.first_name &&<p className='error-contact'>{errors.first_name}</p>}
         <input className='input-contact' placeholder='First Name' name='first_name' onChange={handleInput} value={input.first_name || ""}></input> <br></br>

        {/* {errors.middle_name &&<p className='error-contact'>{errors.middle_name}</p>} */}
         <input className='input-contact' placeholder='Middle Name' name='middle_name' onChange={handleInput} value={input.middle_name || ""}></input> <br></br>



        {errors.last_name &&<p className='error-contact'>{errors.last_name}</p>}
        <input className='input-contact' placeholder='Last Name' name='last_name' onChange={handleInput} value={input.last_name || ""}></input> <br></br> 


       {errors.gender &&<p className='error-contact'>{errors.gender}</p>}
        {gender && (
            <select className='input-contact' style={{marginLeft:'-30px'}} onChange={handleInput} name='gender'  value={input.gender || ""}>
                <option>-----Select Gender----</option>
                {
                    gender.map((g)=>(
                        <option key={g.id} value={g.storeValue}>{g.codeValue}</option>
                    ))
                }
            </select>
        )} <br></br> 

      {errors.date_of_birth &&<p className='error-contact'>{errors.date_of_birth}</p>}
       <input type="date"  style={{marginLeft:'-30px'}} name="date_of_birth" className='input-contact' value={input.date_of_birth || ""} onChange={handleInput}/> <br></br> 
        {/* <label className='name-enterprise'>Description</label> */}
      

        {/* <label className='name-enterprise'>Industry</label> */}
        {/* <input className='input-enterprise' placeholder='Date of Birth' name='dob' onChange={handleInput}></input> <br></br> <br></br> */}

          {errors.isd_code &&<p className='error-contact'>{errors.isd_code}</p>}
            {
              isdvalue && (
                <div style={{marginLeft:'-50px'}}>
                  {/* <label className='name-enterprise'>ISD-Code</label> */}

                  <select name="isd_code" style={{marginLeft:'20px'}}   className='input-contact' value={input.isd_code || ""}  onChange={handleInput} >
                    <option value="">-- Select ISD Code --</option>
                    {isdvalue.map((d)=>(
                      <option key={d.id} value={d.storeValue}  className='input-contact'>{d.codeValue}
                        </option>
                    ))}
                  </select>
                </div>
              )
            }

        {/* <label className='name-enterprise'>Contact-Email</label> */}
        {errors.phone &&<p className='error-contact'>{errors.phone}</p>}
        <input className='input-contact' placeholder='Phone' name='phone'  onChange={handleInput} value={input.phone || ""}></input> <br></br>


        {/* {errors.email &&<p className='error-contact'>{errors.email}</p>} */}
         {errors.email && (<p className='error-contact'>{errors.email}</p>)}

        <input className='input-contact' placeholder=' E-mail' name='email'  onChange={handleInput} value={input.email || ""}></input> <br></br> 

       

                
            {/* {
                qualification &&(
                    
                    <select className='input-bussiness' onChange={handleInput} name='qualification' value={input.qualification || ""}>
                        <option>----Qualification---------</option>
                        { qualification.map((q)=>(
                            <option key={q.id} value={q.storeValue}>{q.codeValue}</option>
                        ))}
                    </select>
                )
            } <br></br> */}

        {/* <input className='input-enterprise' placeholder='Experience' value={input.experience || ""} name='experience' onChange={handleInput}></input> <br></br> */}


        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        


        
   
         <button type="button" onClick={saveContact} id='saveContact'>Save</button>
         <button type="button" onClick={()=>navigate('/contact/review')} id='reviewContact'>Review</button>

         {showPrompt && (
            <div className="prompt-overlay">
              <div className="prompt-box">
                <p>Please fill all fields correctly</p>
                <button onClick={() => setShowPrompt(false)} style={{width:"130px",backgroundColor:"green",border:"none"}}>OK</button>
              </div>
            </div>
          )}
         {/* <button id='review' onClick={()=>navigate('/assign/bussinessunit')}>Assign</button> */}





     </form>

    </div>
  )
}

export default Contact