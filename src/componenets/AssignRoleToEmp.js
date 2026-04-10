import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
const AssignRoleToEmp = () => {

const [roles,setRoles]=useState([])
const[employee,setEmployee]=useState([])
const[selectedEmployee,setSelectedEmployee]=useState({})
const[selectedRole,serSelectedRole]=useState({})
const token=localStorage.getItem("token")
const navigate=useNavigate();

const PORT=process.env.REACT_APP_BACKEND_PORT;
const BASE_URL=process.env.REACT_APP_BASE_URL;


useEffect(()=>{
    axios.get(`${BASE_URL}/employees`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        setEmployee(response.data)
    })
    .catch((err)=>{
        toast.error("errro in employees get")
        console.log("error in employee get",err?.response?.data);
        
    })
},[])


//.........roles get

useEffect(()=>{
    axios.get(`${BASE_URL}/roles`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        setRoles(response.data)
        toast.success("roles fetched")
    })
    .catch((err)=>{
        toast.error("error in role fetching")
        console.log("error in role fetching",err?.response?.data)
    })
},[])


//................handle employee input...........

const handleEmployeeInput=(e)=>{
const {name,value}=e.target;
const selectEmp=value;
console.log("selected employee",selectEmp)

}

//................handle role input...........

const handleRoleInput=(e)=>{
const {name,value}=e.target;
const selectRole=value;
console.log("selected Role",selectRole)

}

//..............assign role to employeee..................




  return (
    <div>

    {
        employee &&(
            <select onChange={handleEmployeeInput} name='name'>
                <option>-----Select Employee---</option>
                {
                    employee.map((emp)=>(
                        <option>{emp.name}</option>
                    ))
                }
            </select>
        )
    }
 <br></br> <br></br>

    {
        roles &&(
            <select onChange={handleRoleInput} name='role_name'>
                <option>-----Select Role---</option>
                {
                    roles.map((re)=>(
                        <option>{re.role_name}</option>
                    ))
                }
            </select>
        )
    }

 {/* <button onClick={assignRole}>Assign</button> */}
    </div>
  )
}

export default AssignRoleToEmp