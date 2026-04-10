import React from 'react'
import './Home.css'
import { useNavigate } from 'react-router-dom'
const Home = () => {

const navigate=useNavigate();

  return (
    <div>

  <div className='menu'>

  <button id='id' onClick={()=>navigate("/main")}>Define Enterprise</button><br></br><br></br>
  <button id='id' onClick={()=>navigate("/add/employee")}> Add Employee</button><br></br><br></br>
  <button id='id' onClick={()=>navigate("/catalogue")}>Product Catalogue</button>

  </div>


    </div>
  )
}

export default Home