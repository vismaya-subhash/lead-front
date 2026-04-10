import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate,useLocation } from 'react-router-dom'
import './PearsonRoleAssign.css'
import { getActiveTower, tower_details } from './TowerConfig'
import LeadDashNav from './LeadDashNav'
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { useSelector } from "react-redux";
const PearsonRoleAssign = () => {


const serverUrl=sessionStorage.getItem("serverUrl") 
const token=sessionStorage.getItem("token")
console.log("server url for rolse assign",serverUrl)   
    
 const[enterprise,setEnterprise]=useState([])

 const[eid,setEid]=useState("")
 const[bussiness,setBussiness]=useState([])
 const[buid,setBuid]=useState("")


 const [keyword, setKeyword] = useState("");
const [employees, setEmployees] = useState([]);
const [selectedEmployee, setSelectedEmployee] = useState(null);
const [showResults, setShowResults] = useState(false);
const [showRoles,setShowRoles]=useState(false)

const[empId,setEmpId]=useState("")

const [bussinessunit,setBussinessunit]=useState([])
const[roles,setRoles]=useState([])

const [selectRole,setSelectRole]=useState([])
const[selectedRoleId,setSelectedRoleId]=useState([])
const[assignedRole,setAssignedRole]=useState("")

const[existRoles,setExistRoles]=useState([])

const[deletedRoleId,setDeletedRoleId]=useState([])

const activeTowerObj=getActiveTower();
console.log("active tower",activeTowerObj?.tower)

const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;


 // fetch enterprise ...................................

 useEffect(()=>{
    axios.get(`${serverUrl}/enterprises`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        setEnterprise(response.data)
        setEid(response?.data[0]?.eid)
        console.log("enterprise get",response.data)
        console.log("eid",response.data[0].eid)
        console.log(response.data)
    })
    .catch((err)=>{
        toast.error("error in enterperise gett...")
    })
 },[token])


 // fetch bussiness units.......................................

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
        setBussiness(response.data)
        
        console.log("bussiness get",response.data)
        
    })
    .catch((err)=>{
        toast.error("error in bussiness gett...")
    })
 },[eid])


 // fetch employeees under the bussiness unitss............................................


 const searchEmployee=(keyword)=>{

    let url = `${serverUrl}/enterprises/${eid}/employee/search?keyword=${keyword}`;

  // ✅ Add buid only if exists
  if (decodedBuid) {
    url += `&buid=${decodedBuid}`;
  } 

  axios.get(url,{
    headers:{
        Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    setEmployees(response.data)
    setShowResults(true)
    console.log("employeee get",response.data)
  })
  .catch((err)=>{
    console.log("errror",err)
    console.log("error resposne",err?.response?.data)
  })

 }

 const selectEmployee = (emp) => {
  setSelectedEmployee(emp);
  console.log("employee",emp)
  setEmpId(emp.empId);
  setKeyword(`${emp.firstName} ${emp.middleName || ""} ${emp.lastName}`);
  setShowResults(false);
  setShowRoles(true)
  console.log("selected employee id",emp.empId)
};


/// Fetch the roles..................................................................

useEffect(()=>{
    if(!eid ) return;

    
    let url = `${serverUrl}/${eid}/roles`;

    // ✅ Add buid only if exists
    if (decodedBuid) {
        url += `?buid=${decodedBuid}`;
    }


    axios.get(url,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        setRoles(response.data)
        console.log("all roles",response.data)
    })
    .catch((err)=>{
        toast.error("eror in getting roles")
        console.log("error in role getting",err?.response?.data)
    })
},[eid,decodedBuid])


const onChangeRole=(role)=>{

 if (selectedRoleId.includes(role.roleId)) {

    setSelectedRoleId(prev => prev.filter(id => id !== role.roleId))
    setSelectRole(prev => prev.filter(name => name !== role.roleName))

  } else {

    setSelectedRoleId(prev => [...prev, role.roleId])
    setSelectRole(prev => [...prev, role.roleName])

  }

    console.log("role name and details",role)
    // setSelectRole(prev=>[...prev,role.roleName])
    // setSelectedRoleId(prev=>[...prev,role.roleId])
    console.log("role name",role.roleName)
    console.log("selected role id",role.roleId)

}


///...........ASSIGN ROLE.............................................................

const assignRole =async(e)=>{

   e.preventDefault();

   try {
    let url=""
     if(decodedBuid){
        url=`${serverUrl}/enterprises/${eid}/assign/employee/role?buid=${buid}`
     } else{
        url=`${serverUrl}/enterprises/${eid}/assign/employee/role`
     }
       const assignResponse= await axios.post(url,{
                employeeId:empId,
                roleId:selectedRoleId,
                tower: activeTowerObj?.tower
            },{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            })
            toast.success("role assigned")
            toast.success("stored in cloud")
            setAssignedRole(selectedRoleId)
            console.log("role assigned")

            // ✅ IMPORTANT: reload assigned roles
              let rurl=""
              if(decodedBuid){
                rurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles?buid=${decodedBuid}`
              }else{
                rurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles`
              }
                const response = await axios.get(
                rurl,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
                );

                setExistRoles(response.data);

                // reset selections
                setSelectedRoleId([]);
                setSelectRole([]);


   } catch (error) {
    
    console.log("error in role assign",error?.response?.data)
   }


}

// Fetch the already assigned roles...................................

useEffect(()=>{

if(!eid || !buid || !empId) return;    

 let rurl=""
  if(decodedBuid){
      rurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles?buid=${decodedBuid}`
  }else{
     rurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles`
     }

 axios.get(rurl,{
    headers:{
        Authorization:`Bearer ${token}`
    }
 })
 .then((response)=>{
    setExistRoles(response.data)
    console.log("already existing roles",response.data)
 })

 .catch((err)=>{
    toast.error("error existing role employee roles get")
    console.log("error in exist role get",err?.response?.data)

 })
   
},[eid,buid,empId])



// select the deleted roles................................

const onDeleteRole = (role) => {

  if (deletedRoleId.includes(role.roleId)) {

    setDeletedRoleId(prev =>
      prev.filter(id => id !== role.roleId)
    );

  } else {

    setDeletedRoleId(prev => [...prev, role.roleId]);

  }

  console.log("deleted roles:", deletedRoleId);
};

/// DELETE THE ROLE ASSIGNED.................................................
 
const deleteRole =async()=>{


  if (deletedRoleId.length === 0) {
    toast.warning("Select at least one role to delete");
    return;
  }

    try {

        // convert array → comma separated string
    const roleIdsParam = deletedRoleId.join(",");

       
    let nurl=""
    if(decodedBuid){
        nurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles/${roleIdsParam}?buid=${decodedBuid}`
    }else{
        nurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles/${roleIdsParam}`
        }

    
       const  deleteResponse= await axios.delete(nurl,{
        headers:{
            Authorization:`Bearer ${token}`
        }
       })
       toast.success("roles deleted")

       // reload roles
       
        let lurl=""
        if(decodedBuid){
            lurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles?buid=${decodedBuid}`
        }else{
            lurl=`${serverUrl}/enterprises/${eid}/employee/${empId}/roles`
            }

        const response = await axios.get(
        lurl,
        {
            headers:{ Authorization:`Bearer ${token}` }
        }
        );

        setExistRoles(response.data);
        setDeletedRoleId([]);


    } catch (error) {
        toast.error("error in role deletion")

        console.log("error in role deletion",error?.response?.data)
        
    }
}


  return (
    <div className="mainContainer">
    <LeadDashNav/>
     <h2 lassName="pageTitle">Enterprise: {enterprise[0]?.name}</h2>

     {/* <select className="dropdown" onChange={(e)=>{setBuid(e.target.value); console.log("bussiness unit buid",e.target.value)}}>
        <option>----Select Bussiness Unit-----</option>
        {
          
            bussiness.map((bu)=>(
                <option key={bu.id} value={bu.buid}>{bu.name}</option>
            ))
        }
     </select> <br></br>
      */}

       {bussinessunit.length > 0 && (
        <input className="dropdown" placeholder='bussiness' value={bussinessunit[0]?.name || ""} readOnly/>
        )}

     <input className="searchInput" placeholder="Search Employee by name or email" value={keyword} onChange={(e)=>
                                    {   const value = e.target.value
                                        setKeyword(value)
                                        searchEmployee(value)
                                    }}
                                    />
    
     
     {showResults && employees.length > 0 && (
        <div className="searchResults">

        {employees.map((emp)=>(
            <div
            key={emp.id}
            className="search-item"
            onClick={()=>{selectEmployee(emp)}} 
            >
            {emp.firstName} {emp.middleName} {emp.lastName}
            </div>
        ))}

        </div>
  )}

 { showRoles && (
    <div className='roleContainer'>

        <div className='roleDivAvailable'>

       

        
        <div className="roleBox">
            {roles.map((r)=>(
                // <p  className="roleDisplay" onClick={()=>{setSelectRole(r.roleName); setSelectedRoleId(r.role_id); console.log(r.roleName);}} key={r.id}>{r.roleName}</p>
                <p key={r.roleId} className={`roleDisplay ${selectedRoleId.includes(r.roleId)? "roleSelected" : ""}`} onClick={()=>{onChangeRole(r)}} >{r.roleName}</p>
            ))}
        </div>
     
        </div>

        <div className="buttonGroup">
            <button className="actionButton" onClick={assignRole}><FaArrowRight /></button>
            <button className="actionButton1" onClick={deleteRole}><FaArrowLeft /></button>
          </div>

        <div className='roleBox'>

             {existRoles.length>0 && (
                existRoles.map((er)=>(
                    // <p key={er.roleId} className={`roleAvailable ${deletedRoleId.includes(er.roleId) ? "roleDeleted" : ""}`} onClick={()=>{onDeleteRole(er)}}>{er.roleName}</p>
             <p 
            key={er.roleId} 
            className={`roleItem ${deletedRoleId.includes(er.roleId) ? "roleDeleted" : ""}`} 
            onClick={()=>onDeleteRole(er)}
            >{er.roleName}</p>
                ))
             )}


            {
                selectRole.map((s)=>(
                    <p >{s}</p>
                ))
            }
        </div>


    </div>
      )}


    </div>
  )
}

export default PearsonRoleAssign