import React from 'react'
import  { useState, useEffect } from 'react';
import axios from 'axios';
import './Main.css'
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const Main = () => {

const serverUrl = sessionStorage.getItem("serverUrl");


  const token = sessionStorage.getItem("token");
  const decode=jwtDecode(token)
  const role=decode.role
  console.log("role in main",role)
 
  useEffect(() => {
    console.log("role in main nav", role);
  }, []);

 // BU is read from BusinessUnitContext / sessionStorage; no route params needed.
 

  // if (token) {
  // const decoded = jwtDecode(token);
  // console.log("Logged in user:", decoded.sub);
  //  }

const [showData,setShowData]=useState(false)
const [checkEnterprise,setCheckEnterprise]=useState(false)
const [checkBussiness,setCheckBussiness]=useState(false)

const navigate=useNavigate();
 const toggleMenu = () => setShowData(!showData);

const goBussiness =()=>{
  navigate('/bussinessUnitCreate')
}

///.....check enterprise created........................................................................

useEffect(()=>{

  if(!token) return;
 const fetchStatus=()=>{ axios.get(`${serverUrl}/check/status`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const {enterpriseCreate,bussinessUnitCreate,regionCreate}=response.data
    setCheckEnterprise(enterpriseCreate)
    console.log("enterprise created ?",enterpriseCreate)
    setCheckBussiness(bussinessUnitCreate)
    console.log("bussinessunit created?",response.data.bussinessUnitCreate)
  })
  .catch((err)=>{
    console.log("error in enterprise check",err.response?.data || err.message)
  })
}
},[token,serverUrl])








// Check territory id defineddd

  return (

    <>

      <div className='side-bar'>

     <nav className="sidebar-fixed">
      <label onClick={()=>{
        if(role.includes("ENTERPRISE_ADMIN"))
          {
           navigate("/enterprise")}}}
           className='sidenav-label' style={{opacity:role.includes("BUSSINESS_ADMIN") ? .5:1, pointerEvents:role.includes("BUSSINESS_ADMIN") ? "none": "auto", cursor:role.includes("BUSSINESS_ADMIN")? "not-allowed" :"pointer" }}>Defines Enterprise</label> <br />
     
      <label onClick={()=>{
        if(checkEnterprise && role.includes("BUSSINESS_ADMIN")){
          navigate(`/bussinessunit`)
        }
         }}   style={{opacity:(checkEnterprise && role !== "BUSSINESS_ADMIN") ? 1:.5,pointerEvents:(checkEnterprise && role !== "BUSSINESS_ADMIN")?"auto":"none",cursor:(checkEnterprise && role !== "BUSSINESS_ADMIN") ? 'pointer':'not-allowed'}}   className='sidenav-label' >Defines Bussiness Unit</label> <br />


     {/* style={{opacity:role==="BUSSINESS_ADMIN" ?  1:.5, pointerEvents:(role==="BUSSINESS_ADMIN") ? "auto":"none", cursor:(role==="BUSSINESS_ADMIN") ? 'pointer':'not-allowed'}} */}

      <label onClick={()=>{
        if ( role.includes("ENTERPRISE_ADMIN") || role.includes("BUSSINESS_ADMIN")
)
        {toggleMenu() }}}
          className='sidenav-label'>Manage Territory</label> <br />

      {showData && (role.includes("ENTERPRISE_ADMIN") || role.includes("BUSSINESS_ADMIN")) &&(
        <div className="submenu">
          {/* <label onClick={() => navigate('/bussinessUnit')} className='sidenav-labela'>- Define BusinessUnit</label><br /> */}
          <label onClick={() =>navigate('/region')} className='sidenav-labela' >- Define Region</label><br />
          <label onClick={()=> navigate('/country')} className='sidenav-labela'>- Define Country</label><br />
          <label onClick={() =>navigate('/zone')} className='sidenav-labela'>- Define Zone</label><br />
          <label onClick={() =>navigate('/state')} className='sidenav-labela'>- Define State</label><br />
          <label onClick={()=> navigate('/district')} className='sidenav-labela'>- Define District</label><br />
          <label onClick={()=> navigate('/teritory')} className='sidenav-labela'>- Define Territory</label><br />
        </div>
      )}

      <label style={{marginTop:"450px"}} onClick={()=> navigate(`/lead/dashboard`)} className='sidenav-labela'>back</label>
    </nav>
      





           </div>

    </>


  );


}

export default Main