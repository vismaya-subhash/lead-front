import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Catalogue.css'
import { useSelector } from "react-redux";

const Catalogue = () => {

const navigate=useNavigate();
const [showProduct,setShowProduct] =useState(false)
const [showService,setShowService]=useState(false)
const toggleMenu=()=>setShowProduct(!showProduct)
const toggleMenu1=()=>setShowService(!showService)

const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null


  return (

    <div>Catalouge



      <div className='side-bar'>

      <nav className="sidebar-fixed">
      <label className='cataloguenav-label'>Catalogue</label> <br />
      <label onClick={toggleMenu} className='sidenav-label'>Product Catalogue</label> <br />

      {showProduct && (
        <div className="submenu">
          <label onClick={() => navigate('/catalogue/product/group')} className='sidenav-labela'>- Define Product Group</label><br />
          <label onClick={() => navigate('/catalogue/product/type')} className='sidenav-labela'>- Define Product Type</label><br />
          <label onClick={()=>navigate('/catalogue/product/skv')} className='sidenav-labela'>- Define Product Skv</label><br />
          
        </div>
      )}


    <label onClick={toggleMenu1} className='sidenav-label'>Service Catalogue</label> <br />

    {showService && (
        <div className="submenu">
          <label onClick={() => navigate('/catalogue/service/group')} className='sidenav-labela'>- Define Service Group</label><br />
          <label onClick={() => navigate('/catalogue/service/type')} className='sidenav-labela'>- Define Service Type</label><br />
          <label onClick={()=>navigate('/catalogue/service/skv')} className='sidenav-labela'>- Define Service Item</label><br />
          
        </div>
      )}

      <label style={{marginTop:"450px"}} onClick={()=> navigate('/lead/dashboard')} className='sidenav-labela'>back</label>
    </nav>
      


           </div>



    </div>
  )
}

export default Catalogue