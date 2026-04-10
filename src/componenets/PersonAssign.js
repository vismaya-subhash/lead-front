import React from 'react'
import'./PersonAssign.css'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import './PersonAssign.css'
import { useNavigate } from 'react-router-dom'
import LeadDashNav from './LeadDashNav';
const PersonAssign = () => {

const token=sessionStorage.getItem("token")
// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const [enterprise,SetEnterprise]=useState({})
const [eid,setEid]=useState("")
const[ename,setEname]=useState("")

const[bussinesses,setBussinesses]=useState([])
const[selectBussiness,setSelectBussiness]=useState({})
const[buid,setBuid]=useState("")
const[bname,setBname]=useState("")
const[showForm,setShowForm]=useState(false)

const[empId,setEmpId]=useState("")
const[selectedEmployee,setSelectedEmployee]=useState({})
const[employees,setEmployees]=useState([])

const[assignBU,setAssignBu]=useState("")

const[existBu,setExistBu]=useState("")
///...............enterprise fetch.........................
// ......enterprise fetching.......................................................

const [message, setMessage] = useState("");
const [messageType, setMessageType] = useState(""); // "error" | "success"

const [tempBuid, setTempBuid] = useState("");
const [tempBname, setTempBname] = useState("");

const[buassign,setBuassign]=useState(false)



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



//.....................employeee fetch.............................................


//........fetch employess full.....................................................

useEffect(()=>{
    if (!eid) return; // wait until eid is set
    axios.get(`${serverUrl}/enterprises/${eid}/employees`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
    //   alert("employyes get")
      setEmployees(Array.isArray(response.data)? response.data:[response.data])
      console.log("error in person get..")
    })
    .catch((err)=>{
        console.log("error in person fetch",err?.response?.data)
        toast.error("error in person fetch...")
    })

},[eid])


//......onchange employee changeee(select)..........................

const handleEmployeeSelect=(e)=>{
const{name,value}=e.target;

  setMessage("");
  setMessageType("");
  setBuassign(false);
  setExistBu("");
  setBuid("");
  setBname("");

const selectEmployeeId=value;
setEmpId(selectEmployeeId)
console.log("selected employee id",selectEmployeeId)
setShowForm(true)

const emp = employees.find((emp) => emp.empId === selectEmployeeId);
console.log("selected employee",emp)

//  if (emp?.bussinessunit && emp.bussinessunit.buid) {
//     setBuid(emp.bussinessunit.buid);
//     setBname(emp.bussinessunit.name);
//     setSelectBussiness(emp.bussinessunit);
//   } else {
//     setBuid("");
//     setBname("");
//     setSelectBussiness({});
//   }
// const existBussiness=emp.buid
// if(emp?.buid){
//     console.log("employe has buid already",existBussiness)
    
//     const bussinessInEmployee=bussinesses.find(bu=>bu.buid===existBussiness)
//     console.log("exist bussiness unit in employee",bussinessInEmployee)
//     setExistBu(bussinessInEmployee)
// }

if (emp?.buid) {
  const bussinessInEmployee = bussinesses.find(bu => bu.buid === emp.buid );

  if (bussinessInEmployee) {
     setMessage("Business Unit already assigned to this employee");
     setMessageType("error");
//   return;
    setBuassign(true);
    setExistBu(bussinessInEmployee);
    setBuid(bussinessInEmployee.buid);   // ✅ IMPORTANT
    setBname(bussinessInEmployee.name);  // ✅ IMPORTANT
  }
}


}


//........bussines unit fetch..........................
useEffect(()=>{

if(!eid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const bu=Array.isArray(response.data)? response.data:[response.data]
    setBussinesses(bu)
    localStorage.setItem("bussinessunit",JSON.stringify(bu))
     console.log("Saved in sessionStorage");
    // alert("bussiness units got")
  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
    toast.error("error in bussiness unit fetching")
  })


},[eid])


//........handle change input.............

const handleAssign=(e)=>{
const{name,value}=e.target;
const sBussinessId=value;
console.log("selected bussiness unit id",sBussinessId)
setTempBuid(sBussinessId)
// setBuid(sBussinessId)
const selectBu=bussinesses.find(b=>b.buid===sBussinessId)
setSelectBussiness(selectBu)
console.log("selected bussiness to assign",selectBu)

const selectbuName=selectBu.name;
// setBname(selectbuName)
setTempBname(selectbuName)
console.log("selected bussiness name",selectbuName)


}
//................onChange on bussiness input................

const handleBussinessValue=(e)=>{
const{name,value}=e.target;
console.log("value",value)

// const selectBussinessId

}

//..........assign bussiness on click

const assignValue= async(e)=>{
   
     if (!selectBussiness?.name) {
    toast.warning("Select a Business Unit first");
    return;
  }

  // ✅ Pass selected BU name to input
  setBname(selectBussiness.name);

    e.preventDefault();
    try {

        const assigndata={
            "employeeId":empId,
            "enterpriseId":eid,
            "bussinessunitId":tempBuid
        }
        const assignResponse= await axios.put(`${serverUrl}/enterprises/${eid}/employee/${empId}/bussinessunit/${tempBuid}`,assigndata,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })
    setBuid(tempBuid);
    setBname(tempBname);
    setExistBu({ buid: tempBuid, name: tempBname });
        toast.success("bussiness unit assigned emloyee sucessfully")
        setMessage("Business Unit assigned successfully");
           setMessageType("success");
    } catch (error) {
        console.log("error in assigning",error?.response?.data)
    }

}
  return (
  

  <div >
    <LeadDashNav/>
       {
        employees&&(
            <select name='empId' onChange={handleEmployeeSelect} className='employee-name'>
                <option>---------Select Employeee----------</option>
                {
                    employees.map((e)=>(
                        <option key={e.id} value={e.empId}>{e.firstName} {e.middleName} {e.lastName}</option>
                    ))
                }
            </select>
        )
       }
 
       {message && buassign &&(
            <div className={`msg-box ${messageType}`}>
                {message}
            </div>
            )}
 
       {
        showForm &&(
            <div className='assignDiv'>
                 
            <div className='bussinessDiv'> 
                <label className='available-bussinessunits'>Available Bussiness Units</label>

                {
                    bussinesses &&(
                        <select onChange={handleAssign} className='bussi'  value={tempBuid || ""}>
                            <option>---Select Bussines Unit---</option>
                            {
                                bussinesses.map((bu)=>(
                                    <option value={bu.buid} key={bu.id}>{bu.name}</option>
                                ))
                            }
                        </select>
                    )
                }

            </div>
                <button onClick={assignValue} className='arrow-btn'>➡️</button>


             <div className='inpDiv'>
                <label className='assigned-bussinessunit'>Assigned Bussiness Unit</label>
                <input value={bname || ""} onChange={handleBussinessValue} name='name' className='bussAssign'></input>
                
            </div>  
                </div>
        )
       }

    



    </div>
  )
}

export default PersonAssign