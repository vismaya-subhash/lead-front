import axios from 'axios'
import { toast } from "react-toastify";
import React from 'react'
import { useState,useEffect } from 'react'
import { jwtDecode } from "jwt-decode";
import { useNavigate } from 'react-router-dom'
const TaskFollowUp = () => {


   
  const token=localStorage.getItem("token")
  const PORT=process.env.REACT_APP_BACKEND_PORT;
  const BASE_URL=process.env.REACT_APP_BASE_URL;
  
  const[enterprise,setEnterprise]=useState([])
  const[eid,setEid]=useState('')
  const[ename,setEname]=useState("")
  
  const[bussinesses,setBussinesses]=useState([])
  const[bussiness,setBussiness]=useState({})
  const[buid,setBuid]=useState("")
  
  const[leadSource,setLeadSource]=useState('')
  const[lead,setLead]=useState([])
  const[selectLead,setSelectLead]=useState({})
  const[lid,setLid]=useState("")
  
// const token = localStorage.getItem("token");

let role = "";
if (token) {
  const decoded = jwtDecode(token);
  role = decoded.role;
  console.log("Decoded JWT:", decoded);
  console.log("logged in role",role)
}
  
// entrprise get..........................................................................

useEffect(()=>{
    
     axios.get(`${BASE_URL}/enterprises`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const enterpriseData= Array.isArray(response.data)? response.data : []
        setEnterprise(enterpriseData)
        console.log("enterprise data",enterpriseData)
        const enterpriseName=enterpriseData[0]?.name;
        console.log("enterprise name",enterpriseName)

        setEid(enterpriseData[0]?.eid)
        setEname(enterpriseName)
        // alert("enterprse get")
    })
    .catch((err)=>{
        toast.error("error in enterprise fetch")
        console.log("error in enterprise get",err?.response?.data)
    })
},[])


/// bussiness unit gett...........................................

useEffect(()=>{

    if(!eid) return;
    axios.get(`${BASE_URL}/enterprises/${eid}/bussinessunits`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const bussinessData= Array.isArray(response.data)? response.data : []
        setBussinesses(bussinessData)
       
        console.log("bussiness data",bussinessData)
        const bussinessName=bussinessData.name;
        //  console.log("bussiness name",bussinessName)
        //  setBussiness(bussinessName)
        // alert("enterprse get")
    })
    .catch((err)=>{
        toast.error("error in enterprise fetch")
        console.log("error in enterprise get",err?.response?.data)
    })
},[eid])


  return (

    <div>
    <h1>hi</h1>


    </div>
  )
}

export default TaskFollowUp