import React from 'react'
import './Personal.css'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import { useLocation } from "react-router-dom";
import { jwtDecode } from 'jwt-decode'
import LeadDashNav from './LeadDashNav';

import { getActiveTower, tower_details } from './TowerConfig'
import { Prev } from 'react-bootstrap/esm/PageItem'
import useFormNavigation from '../hooks/useFormNavigation'
import { useParams } from 'react-router-dom'
import { AiOutlinePauseCircle } from 'react-icons/ai'
import { MdOpacity } from 'react-icons/md'
// import { authHeader } from "../services/helperFunction";

const PersonalManagement = () => {

const token = sessionStorage.getItem("token")
console.log("token",token)


const [isdvalue,SetIsdvalue]=useState([]) 
const [gender,setGender]=useState([])
const[createdEmpId,setCreatedEmpId]=useState(null)
const[qualification,setQualification]=useState([])



const [addressData, setAddressData] = useState({});
const [employeeSaved, setEmployeeSaved] = useState(false);
const[employeExist,SetEmployeeExist]=useState("")

const[data,setData]=useState([])

// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const navigate=useNavigate();

const location = useLocation();
// const email = location.state?.userData?.email;
// const password = location.state?.userData?.password;
const emailSend=sessionStorage.getItem("registerEmail")
const passwordSend=sessionStorage.getItem("registerPassword")

console.log("register email",emailSend)
console.log("register password",passwordSend)

const initialEmployee = {
  name: "",
  gender: "",
  dob: "",
  isdCode: "",
  phone: "",
  email: emailSend || "",
  password:passwordSend || "",
  qualification: "",
  customQualification: "",   // temporary UI field
  experience: ""
};

const emptyEmployee = {
  name: "",
  gender: "",
  dob: "",
  isdCode: "",
  phone: "",
  email: "",
  password: "",
  qualification: "",
  experience: ""
};
const[input,setInput]=useState(initialEmployee)

  // console.log("Email:", email);
  // console.log("Password:", password);

const [enterprise,SetEnterprise]=useState({})
const [eid,setEid]=useState("")
const[ename,setEname]=useState("")

const[bussiness,setBussiness]=useState([])
const[buid,setBuid]=useState("")

const[userId,setUserId]=useState(null)
const[isEmpCreated,setIsEmpCreated]=useState(false)


const [errors, setErrors] = useState({});

const[empExist,setEmpExist]=useState({})
// const [serverUrl, setServerUrl] = useState("");

const serverUrl = sessionStorage.getItem("serverUrl");

const{containerRef,handleKeyDown}=useFormNavigation();

console.log("server url in employee",serverUrl)

const authHeader=token?  
                { Authorization: `Bearer ${token}` }
                : {};



const activeTowerObj=getActiveTower();
const activeTower=activeTowerObj?.tower
/// get active tower................................


useEffect(() => {

  const activeTowerObj = getActiveTower();
  const activeTower = activeTowerObj?.tower;

  if (activeTowerObj) {
    console.log("active tower available", activeTower);
    const serverUrl = activeTowerObj.server;
    console.log("server url", serverUrl);
    // setServerUrl(serverUrl)
    sessionStorage.setItem("serverUrl", serverUrl);
    
  } else {
    console.log("No active tower found");
  }
}, [token, serverUrl]);

// ......enterprise fetching.......................................................

 useEffect(()=>{

  if(!token || !serverUrl ) return;
   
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

 },[token,serverUrl,eid])


/// check employeee created or nott.........................................

useEffect(()=>{

  if(!token) return;
   
  axios.get(`${serverUrl}/enterprises/employee/empty`,{
   
    headers:{
      Authorization: `Bearer ${token}`
    
  }})
  .then((response)=>{
    
   SetEmployeeExist(response.data)
    console.log("employee exist",response.data)
   
  })
  .catch((err)=>{
    console.log("error in employee check status",err?.response?.data)
    toast.error("error in employee check")
  })

},[token,enterprise])



// useEffect(()=>{
  
// const edata=JSON.parse(localStorage.getItem("enterprisedata"))
 

// console.log("enterprisedata",edata)

//  if(edata.length>0){
 
//    const eid=edata[0].eid;
//    const ename=edata[0].name
//    setEname(ename)
//   setEid(eid);
//   console.log("eid=",eid)
//  }
// },[])

//................................bussines unit fetch............................
// useEffect(()=>{
  
//   const bdata=JSON.parse(localStorage.getItem("bussinessunit"))
//   setBussiness(bdata)
//   console.log("bussiness units",bdata)

// },[])


///  


useEffect(()=>{
        
      if(!eid) return
       axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits`,{
        headers:authHeader
       })
       .then((response)=>{
           const bvalue=Array.isArray(response.data)? response.data:[response.data]
           setBussiness(bvalue)
           console.log("bussiness units",bvalue)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
        })

},[eid])



//....................isd values fetch...................................................
useEffect(()=>{
  axios.get(`${serverUrl}/master/code?name=isd/values`,{
    headers:authHeader
  })
  .then((response)=>{
        const values=Array.isArray(response.data)? response.data: response.data.codeValues || [] 
        SetIsdvalue(values)
        // alert("isd value get")
  })
  .catch((err)=>{
    console.log("error in isd fetching:",err?.response.data)
    toast.error("error in isd fetching")
  })
},[])


//..gender feching..........................................................................

useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=gender/values`,{
        headers:authHeader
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


useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=qualification/values`,{
        headers:authHeader
    })
    .then((response)=>{
        const values=Array.isArray(response.data)? response.data: response.data.codeValues || []
        setQualification(values)
    })
    .catch((err)=>{
        console.log("errors",err?.response?.data)
        toast.error("error in qualification fetching")
    })
},[])

//.............onchnage on bussiness to get buid...........




/// input onChange...................................

const handleInput=(e)=>{
    const {name,value}=e.target;

   const updatedInput= {...input,[name]:value}
   setInput(updatedInput)
    // sessionStorage.setItem("pearsonData", JSON.stringify(updatedInput)); 
    
}

//  restores form data when coming back from address page.

useEffect(() => {
  if (location?.state?.employeeData) {
    setInput(location?.state?.employeeData);
  }

  if (location.state?.addressData) {
    setAddressData(location?.state?.addressData);
    console.log("address data",location?.state?.addressData)
  }

    if (location?.state?.employeeId) {
    setCreatedEmpId(location.state.employeeId); // ⭐ restore employee id
  }


  // / 🔥 ADD THIS
  window.history.replaceState({}, document.title);

}, [location.state]);




// useEffect(() => {
  // const saved = sessionStorage.getItem("pearsonData");
//   if (saved) {
//     try {
//       setInput(JSON.parse(saved));
//     } catch {
      // sessionStorage.removeItem("pearsonData");
//     }
//   }
// }, [location.pathname]); // <-- runs on every navigation to this page

///...................address getting.........................


///  check email exist in db table ....................................

// useEffect(()=>{
//   axios.get(`${serverUrl}/get/employee`,{
//     headers:authHeader
//   })
//   .then((response)=>{
//   setEmpExist(response.data)
//   console.log("employeee exist?",response.data)
//   })
//   .catch((err)=>{
//     alert("employee already exist ? fetching")
//     console.log("error in employee exist checking",err)
//   })
  
// },[])






const validateForm = () => {
  let temp = {};

  if (!input.firstName?.trim()) temp.firstName = "First Name is required";

    // if (!input.middleName?.trim()) temp.middleName = "Middle Name is required";

      if (!input.lastName?.trim()) temp.lastName = "Last Name is required";
  

  if (!input.gender) temp.gender = "Gender is required";

  if (!input.dob) temp.dob = "Date of birth is required";

  if (!input.isdCode) temp.isdCode = "ISD code is required";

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

  if (!input.qualification) temp.qualification = "Qualification is required";

  if (!input.experience) {
    temp.experience = "Experience is required";
  } 

  setErrors(temp);

  return Object.keys(temp).length === 0;
};




//  pearson saving...................................................

const saveEmployee =async (e)=>{

      
      console.log("address from address tab",addressData)
   
     if (!validateForm()) {
         toast.warning("Please fix validation errors");
         return;
       }
       e.preventDefault();
       

       const finalQualification =
      input.qualification === "Others"
      ? input.customQualification
     : input.qualification;

     try {
     
     
       let employeeResponse;
       

  
    // CREATE EMPLOYEE DIRECTLY.........................................

          
       let employeeId = createdEmpId; // 🔥 use existing id

    // 🔥 Only create employee if not already created
    if (!employeeId) {

      

        if (token && eid) {
          employeeResponse = await axios.post(
            `${serverUrl}/enterprises/${eid}/employee`,
            {...input,
            qualification: finalQualification},
            { headers: { Authorization: `Bearer ${token}` } }
          );
        }
      
          else {
            employeeResponse = await axios.post(
              `${serverUrl}/create/first/user`,
              {
              ...input,
              tower: activeTowerObj?.tower,
              qualification: finalQualification
            }
            );
            console.log("FULL EMPLOYEE RESPONSE:", employeeResponse);
            console.log("RESPONSE DATA:", employeeResponse.data);
            console.log("EMPLOYEE ID:", employeeResponse.data.empdId);
            console.log("TOKEN:", employeeResponse.data.token);
            const newToken=employeeResponse.data.token;
            console.log("token after registration",employeeResponse.data.token)
            sessionStorage.setItem("token",newToken)

            const decode=jwtDecode(newToken)
            sessionStorage.setItem("role",decode.role)
          }

      employeeId = employeeResponse.data.empdId || employeeResponse.data.empId;
      setCreatedEmpId(employeeId); // 🔥 store id

      toast.success("Employee saved successfully");
      setUserId(employeeResponse.data.empId)
      setEmployeeSaved(true);
    }

          
       

          // ADDRESS (OPTIONAL).........................................
      
          let addressResponse=null;
          // if (!addressData || Object.keys(addressData).length === 0) {
          //   if (window.confirm("Do you want to add address?")) {
          //     navigate("/address/person", {
          //       state: { employeeData: input,
          //               addressData: addressData,
          //               employeeId: employeeId }
          //     });
          //   }
          //   return;
          // }

          // ADDRESS OPTIONAL
            if(!addressData || Object.keys(addressData).length===0){

              const addAddress = window.confirm("Do you want to add address?")

              if(addAddress){

                navigate("/address/person",{
                  state:{
                    employeeData:input,
                    addressData:addressData,
                    employeeId:employeeId
                  }
                })

              }else{

                setInput(emptyEmployee)
                // token ? setTimeout(()=>{navigate("")},800) : setTimeout(()=>{navigate("/enterprise")},800)
               setTimeout(() => navigate(token ? "" : "/enterprise"), 800);

              }

              return
            }

          const latestToken = sessionStorage.getItem("token");
           addressResponse = await axios.post(
            `${serverUrl}/addresses`, addressData,
            latestToken
              ? { headers: { Authorization: `Bearer ${latestToken}` } }
              : {}
          );

          toast.success("address saved sucessfully")

          const isDraftStage = !eid;

          const linkAddress = {
            addressId: addressResponse.data.id,
            entity: isDraftStage ? "EmployeeDraft" : "PersonalManagement",
            // entity: token ? "PersonalManagement" : "EmployeeDraft",
            entityId: employeeId 
          };
          console.log("LINK ADDRESS DATA:", linkAddress);

          await axios.put(
            `${serverUrl}/addresses/link`,
            linkAddress,
            latestToken
              ? { headers: { Authorization: `Bearer ${latestToken}` } }
              : {}
          );

          toast.success("Address linked successfully");

            setInput(emptyEmployee);
            setAddressData({});
            setCreatedEmpId(null);
            setTimeout(()=>{
                  navigate("/enterprise")
                },800)


            }


    // const exist= await axios.get(`${serverUrl}/get/employeee`,{
    //   email
    // })
    //     if(exist){
    //       alert("employee already exists")
    //       }
    
     
    //     let employeResponse;
    //       if (savedPerson && savedPerson.id) {
    //             console.log("Empployee already created with id:", savedPerson.id);
    //             employeResponse = { data: savedPerson };
    //       } 
    //     else{
    //          employeResponse= await axios.post(`${serverUrl}/enterprises/${eid}/employee`,input,{
    //               headers:authHeader
    //           })
    //           alert("employee  saved")
    //           sessionStorage.setItem("pearsonData", JSON.stringify(employeResponse.data));
    //     }
 

    // if address data not present can go to addresss tab.......................
    //     if(!addressData){
    //       if(window.confirm("Need to add address now?")){
    //         navigate(`/address/person`)
    //         return;
    //       }
    //     }
    // let addressResponse=null;

    // if(addressData){

    //     addressResponse= await axios.post(`${serverUrl}/addresses`,addressData,{
    //       headers:authHeader
    //     })
    //     alert("address added")
            
    //     }else{
    //       alert("address not found")
    //     }

    //   if(addressResponse){
    //       const aid=addressResponse.data.id
    //       const emid=employeResponse.data.empId
    //       console.log("addressId",aid)
    //       console.log("employeeId",emid)

    //       if(!aid || !emid){
    //         console.log("misssing id for link")
    //       }

    //       const linkAddress={
    //         "addressId":aid,
    //         "entity":"PersonalManagement",
    //         "entityId":emid
    //       }

    //        await axios.put(`${serverUrl}/addresses/link`,linkAddress,{
    //             headers:authHeader
    //           })
    //           console.log("address linked successfully")
    //           alert("address linked sucessfully")


    //   }
      
        // sessionStorage.removeItem("pearsonData"); 
        // sessionStorage.removeItem("addressData");
        // setInput({});
 
      //  console.log("Cleared BU and address data from localStorage and form");

             
     catch (error) {
         console.log("FULL ERROR:", error);
        console.log("RESPONSE:", error?.response);
        console.log("DATA:", error?.response?.data);

        if(error?.response?.status===409) {
          setErrors(prev=>(
            {...prev,email:"Email already exists"
          }))
          return;
        }

        toast.error("Error saving and linking employee");
    }

    
  
}
  return (
    <div ref={containerRef} onKeyDown={handleKeyDown}>

     <LeadDashNav />
 {/* <h1>Add Employeee</h1> */}

  <div className='panel' >
      <button id='employeeId' >Employee</button>
       <button id='addresIdOfEmployee' onClick={()=>{navigate('/address/person',{
                                                    state:{
                                                      employeeData:input,
                                                      addressData: addressData,
                                                      employeeId: createdEmpId 
                                                    }
                                                  })}}>Address</button>
  </div> <br></br>

  <form className='PersonalForm' 
  >


       <label className='enterprise-name'>Enterprise: {ename}</label>

     

  
        {/* <label className='name-enterprise'>Enterprise</label> */}
        {errors.firstName && <p className="error">{errors.firstName}</p>}
        <input className='input-employee' placeholder='First Name' name='firstName' onChange={handleInput} value={input.firstName || ""} ></input> <br></br> 

         {/* {errors.middleName && <p className="error">{errors.middleName}</p>}  */}
        <input className='input-employee' placeholder='Middle Name' name='middleName' onChange={handleInput} value={input.middleName || ""} ></input> <br></br> 

         {errors.lastName && <p className="error">{errors.lastName}</p>}
        <input className='input-employee' placeholder='Last Name' name='lastName' onChange={handleInput} value={input.lastName || ""} ></input> <br></br> 

       

        {errors.gender && <p className="error">{errors.gender}</p>}
        {gender && (
            <select className='input-employee' onChange={handleInput} name='gender' value={input.gender || ""} >
                <option>-----Select Gender----</option>
                {
                    gender.map((g)=>(
                        <option key={g.id} value={g.storeValue}>{g.codeValue}</option>
                    ))
                }
            </select>
        )} <br></br> 

      {errors.dob && <p className="error">{errors.dob}</p>}
       <input type="date"  name="dob" className='input-employee' value={input.dob || ""} onChange={handleInput} /> <br></br> 
        {/* <label className='name-enterprise'>Description</label> */}
      

        {/* <label className='name-enterprise'>Industry</label> */}
        {/* <input className='input-enterprise' placeholder='Date of Birth' name='dob' onChange={handleInput}></input> <br></br> <br></br> */}

          {errors.isdValue && <p className="error">{errors.isdValue}</p>}
            {
              isdvalue && (
                <div>
                  {/* <label className='name-enterprise'>ISD-Code</label> */}

                  <select name="isdCode"   className='input-employee'  onChange={handleInput} value={input.isdCode || ""} >
                    <option value="">-- Select ISD Code --</option>
                    {isdvalue.map((d)=>(
                      <option key={d.id} value={d.storeValue}  className='input-enterprise'>{d.codeValue}
                        </option>
                    ))}
                  </select>
                </div>
              )
            }

        {/* <label className='name-enterprise'>Contact-Email</label> */}
        {errors.phone && <p className="error">{errors.phone}</p>}
        <input className='input-employee' placeholder='Phone' name='phone' value={input.phone || ""} onChange={handleInput}></input> <br></br>


       {errors.email && <p className="error">{errors.email}</p>}
        <input className='input-employee' placeholder=' E-mail' name='email' value={input.email || "" }  onChange={handleInput}></input> <br></br> 

       

        {errors.qualification && <p className="error">{errors.qualification}</p>}   
       {
        qualification &&(
            
            <select className='input-employee' onChange={handleInput} name='qualification' value={input.qualification || ""} >
                <option>----Qualification---------</option>
                
                { qualification.map((q)=>(
                    <option key={q.id} value={q.storeValue}>{q.codeValue}</option>
                ))}
            </select>
        )
       } 
       
       {input.qualification === "Others" && (
          <input
            type="text"
            className='input-employee'
            style={{border:"2px solid grey",borderRadius:"5px",height:"40px"}}
            placeholder="Enter Qualification"
           onChange={handleInput} name="customQualification" value={input.customQualification || ""}
          />
        )}
       
       <br></br>


    {errors.experience && <p className="error">{errors.experience}</p>}
     <input className='input-employee' placeholder='Experience' value={input.experience || ""} name='experience' onChange={handleInput}></input> <br></br>


        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        


      
   
         <button type="button" onClick={saveEmployee} id='saveEmployee' >Save</button> <br></br>
         <button type="button" onClick={()=>navigate('/person/review')} id='reviewPerson' disabled={employeExist && !createdEmpId} >Review</button>
         {/* <button id='assignPerson' onClick={()=>navigate('/assign/bussinessunit')} disabled={employeExist && !createdEmpId}>Assign BU</button> */}
         {/* <button onClick={()=>navigate('/assign/territory')} id='assignTerritory' disabled={employeExist && !createdEmpId}>Assign Territory</button> */}
         <button onClick={()=>navigate('/assign/role')} id='assignRole' disabled={employeExist && !createdEmpId}>Role Assign</button>

    
        {/* <button type="button" onClick={saveEmployee} id='saveEmployee' >Save</button> <br></br>
         <button type="button" onClick={()=>navigate('/person/review')} id='reviewPerson'  >Review</button>
         <button id='assignPerson' onClick={()=>navigate('/assign/bussinessunit')} disabled={!userId} style={{opacity :!userId ? .5: 1, pointerEvents: !userId ? "not-allowed" :"allowed" }}>Assign BU</button>
         <button onClick={()=>navigate('/assign/territory')} id='assignTerritory' disabled={!userId} style={{opacity :!userId ? .5: 1, pointerEvents: !userId ? "not-allowed" :"allowed" }}>Assign Territory</button>
         <button onClick={()=>navigate('/assign/role')} id='assignRole' disabled={!userId} style={{opacity :!userId ? .5: 1, pointerEvents: !userId ? "not-allowed" :"allowed" }}>Role Assign</button> */}

      


 </form>


    </div>
  )
}

export default PersonalManagement