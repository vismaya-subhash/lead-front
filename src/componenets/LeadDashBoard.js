import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from "react-toastify";
import './LeadDashBoard.css'
import { FaUserCircle } from "react-icons/fa";
import LeadDashNav from './LeadDashNav'
import { jwtDecode } from 'jwt-decode'
import { useDispatch, useSelector } from "react-redux";
import { setBusinessUnitName } from "../store/businessUnitSlice";

const LeadDashBoard = () => {

const [showData,setShowData]=useState(false)

const token=sessionStorage.getItem("token");


const decodedToken=jwtDecode(token)
const role=decodedToken.role;
console.log("role in leadDashNav",decodedToken.role);


// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl");

const[showPassword,setShowPassword]=useState(false)


const dispatch = useDispatch();
const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const effectiveBuid = businessUnitId ;


console.log("Real BU:", effectiveBuid);




 const toggleMenu = () => setShowData(!showData);

const navigate=useNavigate();

const[enterprises,setEnterprises]=useState([])
const[eid,setEid]=useState(null)
const[ename,setEname]=useState("")
const[buName,setBuName]=useState("")

 useEffect(()=>{
   
  axios.get(`${serverUrl}/enterprises`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    const value=Array.isArray(response.data)?response.data:[response.data]
    console.log("enterprise",value)
    setEnterprises(value)
    setEid(value[0]?.eid)
    console.log("enterprise eid",value[0]?.eid)
    const name=value[0]?.name;
    console.log("enterprise name",name)
    setEname(name)
  })
  .catch((err)=>{
    console.log("error in enterprise get",err?.response?.data)
    toast.error("error in entrprise get")
  })


 },[])



 /// get bussiness unit. based of user logged in.................................


 
 useEffect(() => {
  if (!eid) return;

  let url = "";

  // if (role === "ENTERPRISE_ADMIN") {
   if (effectiveBuid) {// must have BU selected

    url = `${serverUrl}/enterprises/${eid}/bussinessunits/${effectiveBuid}`;
  } else {
    url = `${serverUrl}/enterprises/${eid}/bussinessunits`;
  }

  console.log("Calling API:", url);

  axios.get(url, {
    headers: { Authorization: `Bearer ${token}` }
  })
  .then((response) => {
   

       const bvalue=Array.isArray(response.data)? response.data:[response.data]
        console.log("BU response:",bvalue);
     
       setBuName(bvalue[0]?.name)
   
      console.log("bussiness unit name in lead dash board",bvalue[0].name)
  

  })
  .catch(err => {
    console.log("Error:", err?.response?.data);
  });

}, [eid, effectiveBuid, role]);

 // show password............................................................

const showPasswordToggle =()=>{
  setShowPassword(prev => !prev)
}


  return (


    <div >

      
     <header>
      <div className='head'>
       <div className='software-name'>XYZ</div>
       <div className='e-name'>{ename}</div> 
       <span className='slash'>/</span>
       <div className='bu-name'>{buName}</div>
       </div>
       <div className="user-menu" >
        <FaUserCircle size={30} onClick={showPasswordToggle} />

         </div>

   {/* <div className="dropdown">
    <p>Profile</p>
    <p>Logout</p>
  </div> */}
        
     </header>

      <LeadDashNav/>

      <div className="dashboard-content">
        
        {/* Your page content goes here */}
      </div>

       {
        showPassword &&(
            <div className="dropdown">
              <p onClick={()=>{navigate("/change/password")}}>Profile</p>
              <p onClick={()=>{navigate('/')}}>Logout</p>
            </div> 
        )
       }



    </div>
  )
}

export default LeadDashBoard