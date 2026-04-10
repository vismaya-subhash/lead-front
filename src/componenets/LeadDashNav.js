import React from 'react'
import  { useState, useEffect } from 'react';
import axios from 'axios';
import './LeadDashNav.css'
import { useNavigate } from 'react-router-dom';

const LeadDashNav = () => {


 // BU context is available if needed in future; navigation now doesn't rely on URL params.

   
// const decodedBuid= buids? atob(buids): null
// console.log("encoded buid in leaddashNav",buids)
// // const decodedBuid = safeDecode(buid);


//  console.log('seelcted bussiness unit buid',decodedBuid)   
    
const [showData,setShowData]=useState(false)
const [showLead,setShowLead]=useState(false)

const navigate=useNavigate();
 const toggleMenu = () => setShowData(!showData);
 const toggleLead=()=>setShowLead(!showLead)
 const[checkBussiness,setCheckBussiness]=useState(false)

 const token=sessionStorage.getItem("token")
const tserver=sessionStorage.getItem("serverUrl")

 // CHECK STATUS............................................

useEffect(()=>{


const fetchStatus= async()=>{

  if (!token) return; 
      
  try {
    const buResponse= await axios.get(`${tserver}/check/status`,{
       headers:{
        Authorization:`Bearer ${token}`
       }
    })
      console.log("enterprise created ?",buResponse.data)

      const {enterpriseCreate,bussinessUnitCreate}=buResponse.data;
      console.log("bussiness unit status",enterpriseCreate)
      setCheckBussiness(enterpriseCreate)

  } catch (error) {
    // alert("enterprise not created")
    if (error.response) {
      console.log("Backend message:", error.response.data);
    }
  }
      
}

fetchStatus(); 

},[token,tserver])


// helper function for path setup............


  return (
    <div>


      <div className='side-bar'>

     <nav className="lead-sidebar-fixed">
        <label onClick={toggleLead} className='lead-sidenav-label'> Manage Lead</label> 
        {
            showLead &&(
                <div className='lead-menu'>
                    <label onClick={()=>navigate(`/lead`)} className='lead-sidenav-labela'
                    
                    
                    style={{marginTop:"10px"}}>- Manage Lead</label> <br></br>
                    <label onClick={()=>navigate(`/lead/glance`)} className='lead-sidenav-labela'>- Lead At Glance</label>

                </div>
            )
        }
        <label onClick={()=>navigate(`/contact`)} className='lead-sidenav-label' style={{marginTop:"20px"}}>Manage Contact</label> <br />
        <label onClick={()=>navigate(`/employee/bussiness`)} className='lead-sidenav-label' style={{marginTop:"-2px"}}>Manage Employee</label> <br />
        <label onClick={toggleMenu} className='lead-sidenav-label' style={{marginTop:"-1px"}}>Admin</label>
      


        

        {showData && (
         <div className="teri-submenu">
           <label onClick={()=>navigate(`/region`)}  className='lead-sidenav-label-admin' style={{marginTop:"22px"}}>Manage Territory</label>
           <label onClick={()=>navigate(`/catalogue`)}  className='lead-sidenav-label-admin' style={{marginTop:"22px"}}>Manage Catalogue</label>
           <label onClick={()=>navigate(`/lead/status`)}  className='lead-sidenav-label-admin' style={{marginTop:"22px"}}>Manage Status</label>
            
            

            {/* <label onClick={() => navigate('/bussinessUnit')} className='lead-sidenav-labela'>- Define BusinessUnit</label><br /> */}
            {/* <label onClick={() => navigate('/region')} className='lead-sidenav-labela'>- Define Region</label><br />
            <label onClick={()=>navigate('/country')} className='lead-sidenav-labela'>- Define Country</label><br />
            <label onClick={() =>navigate('/zone')} className='lead-sidenav-labela'>- Define Zone</label><br />
            <label onClick={() =>navigate('/state')} className='lead-sidenav-labela'>- Define State</label><br />
            <label onClick={()=> navigate('/district')} className='lead-sidenav-labela'>- Define District</label><br />
            <label onClick={()=>navigate('/teritory')} className='lead-sidenav-labela'>- Define Territory</label><br /> */}
        </div>
        )}
         
     
    
 
      <label style={{marginTop:"200px"}} onClick={()=> { navigate('/login'); sessionStorage.removeItem("serverUrl"); sessionStorage.clear();}} className='lead-sidenav-labela'>logout</label>
      <label style={{marginTop:"320px"}} onClick={()=> { navigate('/bussiness/tail'); }} className='lead-sidenav-labela'>BU Page</label> 
    </nav>
      


           </div>


    </div>
  )
}

export default LeadDashNav