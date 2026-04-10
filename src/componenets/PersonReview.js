import React from 'react'
import { useState,useEffect } from 'react';
import axios from 'axios';
import { toast } from "react-toastify";
import './PersonReview.css'
import { useNavigate } from 'react-router-dom';
import LeadDashNav from './LeadDashNav';
import useFormNavigation from '../hooks/useFormNavigation';
import { useSelector } from "react-redux";
const PersonReview = () => {

const token=sessionStorage.getItem("token")

// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const{containerRef,handleKeyDown}=useFormNavigation();
const [addresses, setAddresses] = useState([]);
const [address,setAddress]=useState({})
const [aid,setAid]=useState(null)

const [gender,setGender]=useState([])
const[qualification,setQualification]=useState([])
const [showDropdown, setShowDropdown] = useState(false);

 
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

const[buid,SetBuid]=useState("")
const [bussinessunit,setBussinessunit]=useState([])


const [searchTerm, setSearchTerm] = useState("");


const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;


//..........enterprise fetch....................................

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
    console.log("eid",value[0]?.eid)
  })
  .catch((err)=>{
    console.log("error in enterprise get",err?.response?.data)
    toast.error("error in entrprise get")
  })

 },[token])


 /// get businesss unit..........................................

 
useEffect(()=>{

  if(!eid ) return;

 
  console.log("Calling BU API with eid:", eid);
   let url=`${serverUrl}/enterprises/${eid}/bussinessunits`

   if(decodedBuid){
    url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
   }

  axios.get(url,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const bu=Array.isArray(response.data)? response.data:[response.data]
    setBussinessunit(bu)
    SetBuid(bu[0]?.buid)
    console.log("bussiness unit in employee under bu",bu[0]?.buid)
    console.log("busssiness units under enterprise in employee unde bu",bu)
    // localStorage.setItem("bussinessunit",JSON.stringify(bu))
     
    // alert("bussiness units got")
  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
    toast.error("error in bussiness unit fetching")
  })

},[eid,decodedBuid,token])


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

//................qualification fetch...............................................

useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=qualification/values`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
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

//........fetch employess full......................................................................


useEffect(()=>{

    if (!eid) return; // wait until eid is set


   let url = `${serverUrl}/enterprises/${eid}/employees`;

   if (decodedBuid) {
      url = `${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}/employees`;
  
    } else if(buid){
     url=`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/employees`
     }

    axios.get(url,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
    //   alert("employyes get")
      setEmployees(Array.isArray(response.data)? response.data:[response.data])
      console.log("employee get")
    })
    .catch((err)=>{
        console.log("error in person fetch",err?.response?.data)
        console.log("psrtial in person fetch",err?.response)
        console.log(" full error in person fetch",err)
        toast.error("error in person fetch...")
    })

},[eid,decodedBuid,buid])


/// filter employeess..............................

const filterEmployee= employees.filter((emp)=>{
    const fullEmployee= `${emp.firstName || ""} ${emp.middleName || ""} ${emp.lastName || ""}`
    return fullEmployee.toLowerCase().includes(searchTerm.toLowerCase());
})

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




//..............handle values for select employee...................

const handleEmployeeSelect=(e)=>{
const {name,value}=e.target;
const selectEmployeeId=value;
setEmpId(selectEmployeeId)
console.log("select employeeId",value)


const selEmployee=employees.find(e=>e.empId===selectEmployeeId)
setSelectEmployee(selEmployee)
console.log("select employee",selEmployee)

const selectaddressId=selEmployee?.addressId;

console.log("Address id of select employye",selectaddressId)

  setShowForm(true);

  if(selectaddressId){
    const selectAddres=addresses.find(a=>a.id===selectaddressId)
    setAddress(selectAddres)
    console.log("address of belong employee",selectAddres)

    setAid(selectaddressId)
    console.log("Address id of select employye",selectaddressId)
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

// employeee select on drop down................................

const handleSelectEmployee = (emp) => {
  const fullName = `${emp.firstName} ${emp.middleName || ""} ${emp.lastName || ""}`;

  setSearchTerm(fullName);   // show name
  setEmpId(emp.empId);       // store id

  handleEmployeeSelect({
    target: { value: emp.empId }
  });

  setShowDropdown(false);
};


//........................handle employye.input for update.............................................

const handleEmployeeUpdate=(e)=>{
    const {name,value}=e.target;
    setSelectEmployee({...selectEmployee,[name]:value})
}


//............handle address input for update..............
 const handleAddressUpdate=(e)=>{

     const{name,value}=e.target;
     setAddress({...address,[name]:value})
 }

 const updatePerson = async(e)=>{

    e.preventDefault();

    try {

         // ✅ Dynamic URL based on BU
            let url = `${serverUrl}/enterprises/${eid}/employee/${empId}`;

            if (buid) {
            url = `${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/employee/${empId}`;
            }

            const personResponse = await axios.put(url, selectEmployee, {
            headers: {
                Authorization: `Bearer ${token}`
            }
            });
        // const personResponse= await axios.put(`${serverUrl}/enterprises/${eid}/employee/${empId}`,selectEmployee,{
        // headers:{
        //     Authorization:`Bearer ${token}`
        // }

    // })
        console.log("rerson response",personResponse.data.empId)
        toast.success("Person details updated")

            let addressIdToLink;
            if(address?.id) {
                
            // update existing address
            
            const addressResponse = await axios.put(`${serverUrl}/addresses/${aid}`, address, {
                headers: { Authorization: `Bearer ${token}` }
            });
            addressIdToLink = addressResponse.data.id;
            toast.success("Address updated");
           
        } else {
        
        // create new address
          const addressResponse = await axios.post(`${serverUrl}/addresses`, address, {
                headers: { Authorization: `Bearer ${token}` }
              });

            addressIdToLink = addressResponse.data.id;
            toast.success("New address added");
            
           

            }
                
  

    const linkedData={
        "addressId":addressIdToLink,
        "entity":"PersonalManagement",
        "entityId":personResponse?.data?.empId
    
    }

   
        const linkResponse= await axios.put(`${serverUrl}/addresses/link`,linkedData,{
            headers:{
                Authorization: `Bearer ${token}`
                    }
                })
    
            toast.success("address linked successfuly")
    
            // Clear form
                    
            decodedBuid ? navigate('/employee/bussiness'): navigate('/add/Employee')



    } catch (error) {
        toast.error("error in linking")
        console.log("error in linking",error?.response?.data)
        console.log("full errror",error)
    }

    

 }

  return (
    <div>
    <LeadDashNav/>
   <p className='no-of-employee'>Total Employees: {employees.length}</p> <br></br>

   
    <label className="label-selectEmployee">Business Unit :</label>  
         {bussinessunit.length > 0 && (
        <input className="employee-drop" placeholder='bussiness' value={bussinessunit[0]?.name || ""} readOnly/> 
        )} <br></br>

   {/* <h2 className='label-selectEmployee'>Select Employeee </h2> */}
    {/* {
        employees &&(
            <select name='empId' onChange={handleEmployeeSelect} className='employee-drop'>
                <option>----Choose Employee----</option>
                {
                    employees.map((emp)=>(
                        <option key={emp.id}  value={emp.empId}>{`${emp.firstName || ""} ${emp.middleName || ""}   ${emp.lastName || ""}`}</option>
                    ))
                }
            </select>
        )
    } */}

        <input className='label-selectEmployee1' type="text"  placeholder="Search employee..."  value={searchTerm}  onChange={(e) => {
                                                                    setSearchTerm(e.target.value);
                                                                    setShowDropdown(true);
                                                                    }}
                                                                onFocus={() => setShowDropdown(true)}/> <br></br>

            {/* Dropdown */}
            {showDropdown && (
                <div className='name-dropdown'  >
                {filterEmployee.map((emp) => (
                    
                    <div className='name-dropdown-value' key={emp.id} onClick={() => handleSelectEmployee(emp)}>{emp.firstName} {emp.middleName} {emp.lastName} </div>
                ))}
                </div>
            )}
    
  

    
    { showForm &&(

       <div className='reviewDivPerson' ref={containerRef} onKeyDown={handleKeyDown}>


 

       <form className='PersonFrom-review'>

         

        <label className='person-name' style={{fontWeight:"bold"}}>First Name:</label>
        <input className='person-input-edit' name='firstName' onChange={handleEmployeeUpdate} value={selectEmployee.firstName || ""}></input> <br></br>

         <label className='person-name' style={{fontWeight:"bold"}}>Middle Name:</label>
        <input className='person-input-edit' name='middleName' onChange={handleEmployeeUpdate} value={selectEmployee.middleName || ""}></input> <br></br>

         <label className='person-name' style={{fontWeight:"bold"}}>Last Name:</label>
        <input className='person-input-edit' name='lastName' onChange={handleEmployeeUpdate} value={selectEmployee.lastName || ""}></input> <br></br>

        <label className='person-name' style={{fontWeight:"bold"}}>Gender:</label>
         {gender && (
            <select className='person-input-edit'  name='gender' onChange={handleEmployeeUpdate} value={selectEmployee.gender || ""}>
                <option>-----Select Gender----</option>
                {
                    gender.map((g)=>(
                        <option key={g.id} value={g.storeValue}>{g.codeValue}</option>
                    ))
                }
            </select>
        )} <br></br> 

        <label className='person-name' style={{fontWeight:"bold"}}>Date-Of-Birth:</label>
        <input type='date' className='person-input-edit' name='dob'  onChange={handleEmployeeUpdate} value={selectEmployee.dob || ""}></input> <br></br>

        


               <label className='person-name' style={{fontWeight:"bold",width:"250px"}}>ISD-Code:</label> 

            {
              isdvalue && (
                
                 

                          <select name="isdCode" style={{ width: "330px", height: "40px" }} onChange={handleEmployeeUpdate} value={selectEmployee.isdCode || ""} className='person-input-edit'>
                              <option value="" >-- Select ISD Code --</option>
                              {isdvalue.map((d) => (
                                <option key={d.id} value={d.storeValue} style={{fontWeight:"bold"}} >{d.codeValue}</option>
                              ))}
                            </select>
                
              )
            }

        {/* <input className='input-bussiness' name='isdCode' onChange={handleInput}></input> <br></br> */}

        <label className='person-name' style={{fontWeight:"bold"}} >Contact Number:</label>
        <input className='person-input-edit' name='phone' onChange={handleEmployeeUpdate} value={selectEmployee.phone || ""}></input> <br></br>

        <label className='person-name' style={{fontWeight:"bold"}} >E-mail:</label>
        <input className='person-input-edit' name='email' onChange={handleEmployeeUpdate} value={selectEmployee.email || ""}></input> <br></br>

        <label className='person-name' style={{fontWeight:"bold"}} >Qualificaton:</label>
    
       {
        qualification &&(
            
            <select className='person-input-edit' name='qualification' onChange={handleEmployeeUpdate} value={selectEmployee.qualification || ""}>
                <option>----Qualification---------</option>
                { qualification.map((q)=>(
                    <option key={q.id} value={q.storeValue}>{q.codeValue}</option>
                ))}
            </select>
        )
       } <br></br>

         <label className='person-name' style={{fontWeight:"bold"}} >Experience:</label>
         <input className='person-input-edit' name='experience' onChange={handleEmployeeUpdate} value={selectEmployee.experience || ""}></input> <br></br>


            {
              activeInp && (
                <div>
                  <label className='person-name' style={{fontWeight:"bold"}}>IsActive:</label> 

                  <select name='active' className='person-input-edit'  style={{ width: "340px", height: "40px" }} onChange={handleEmployeeUpdate} value={selectEmployee.active || ""}>

                    <option value="">-- Select Active  --</option>

                    {
                      activeInp.map((act)=>(
                        <option key={act.id} value={act.storeValue}>
                          {act?.codeValue}
                        </option>
                      ))
                    }

                  </select>
                </div>
              )
            }
   
        <button onClick={updatePerson} id='updatePerson'>Update</button>

      </form>



      <form className='addressPersonReview'>


        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}} >Door Number</label>
        <input className='input-address' name='doorNumber' value={address?.doorNumber || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>Building Name</label>
        <input className='input-address' name='buildingName' value={address?.buildingName || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>Street</label>
        <input className='input-address' name='street' value={address?.street || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>Locality</label>
        <input className='input-address' name='locality' value={address?.locality || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>Area</label>
        <input className='input-address' name='area' value={address?.area || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>City</label>
        <input className='input-address' name='city' value={address?.city || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>State</label>
        <input className='input-address' name='state' value={address?.state || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>Country</label>
        <input className='input-address' name='country' value={address?.country || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input> <br></br>

        <label className='names-bussiness' style={{fontWeight:"bold",color:"white"}}>Zip-Code</label>
        <input className='input-address' name='zipCode' value={address?.zipCode || ""} style={{color:"white"}} onChange={handleAddressUpdate}></input>

       </form>






      </div>


    )}

   
       

    </div>
  )
}

export default PersonReview