import React from 'react'
import  { useState, useEffect } from 'react';
import axios from 'axios';
import './Main.css'
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const Main = () => {
  const navigate = useNavigate();
  const [showData, setShowData] = useState(false);
  const [checkEnterprise, setCheckEnterprise] = useState(false);
  const [checkBussiness, setCheckBussiness] = useState(false);

  const serverUrl = sessionStorage.getItem("serverUrl");
  const token = sessionStorage.getItem("token");

  let role = null;
  let hasValidToken = false;
  if (typeof token === "string" && token.trim() !== "") {
    try {
      const decoded = jwtDecode(token);
      role = decoded.role;
      hasValidToken = true;
    } catch {
      hasValidToken = false;
    }
  }

  useEffect(() => {
    if (!hasValidToken) {
      navigate("/login", { replace: true });
    }
  }, [hasValidToken, navigate]);

  useEffect(() => {
    if (hasValidToken) {
      console.log("role in main nav", role);
    }
  }, [hasValidToken, role]);

 // BU is read from BusinessUnitContext / sessionStorage; no route params needed.
 

  // if (token) {
  // const decoded = jwtDecode(token);
  // console.log("Logged in user:", decoded.sub);
  //  }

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

  if (!hasValidToken) {
    return null;
  }







// Check territory id defineddd

  return (

    <>

      <div className='side-bar'>

     <nav className="sidebar-fixed">
      <label onClick={()=>{
        if(role!=="BUSSINESS_ADMIN")
          {
           navigate("/enterprise")}}}
           className='sidenav-label' style={{opacity:role ==="BUSSINESS_ADMIN" ? .5:1, pointerEvents:role ==="BUSSINESS_ADMIN" ? "none": "auto", cursor:role ==="BUSSINESS_ADMIN"? "not-allowed" :"pointer" }}>Defines Enterprise</label> <br />
     
      <label onClick={()=>{
        if(checkEnterprise && role !=="BUSSINESS_ADMIN"){
          navigate(`/bussinessunit`)
        }
      }}   style={{opacity:(checkEnterprise && role !== "BUSSINESS_ADMIN") ? 1:.5,pointerEvents:(checkEnterprise && role !== "BUSSINESS_ADMIN")?"auto":"none",cursor:(checkEnterprise && role !== "BUSSINESS_ADMIN") ? 'pointer':'not-allowed'}}   className='sidenav-label' >Defines Bussiness Unit</label> <br />


     {/* style={{opacity:role==="BUSSINESS_ADMIN" ?  1:.5, pointerEvents:(role==="BUSSINESS_ADMIN") ? "auto":"none", cursor:(role==="BUSSINESS_ADMIN") ? 'pointer':'not-allowed'}} */}

      <label onClick={()=>{
        if(role==="ENTERPRISE_ADMIN" || role==="BUSSINESS_ADMIN") 
        {toggleMenu() }}}
          className='sidenav-label'>Manage Territory</label> <br />

      {showData && (role==="ENTERPRISE_ADMIN" || role==="BUSSINESS_ADMIN") &&(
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

      <label style={{marginTop:"450px"}} onClick={()=> navigate(`/lead/dashboard`)} className='sidenav-labela'>logout</label>
    </nav>
      





           </div>

    </>


  );


}

export default Main