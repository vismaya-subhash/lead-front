import React from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './EnterpriseLogonTail.css'
import { FaBuilding } from "react-icons/fa";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { useDispatch } from "react-redux";
import { setBusinessUnitId, setBusinessUnitName } from "../store/businessUnitSlice";

const EnterpriseLoginTail = () => {

    const[enterprise,setEnterprise]=useState([])
    const[eid,setEid]=useState("")
    const[ename,setEname]=useState("")
    const [bussinessunits,setBussinessunits]=useState([])


 const navigate=useNavigate();
 const dispatch = useDispatch();

  const token = sessionStorage.getItem("token");
  if (token) {
  const decoded = jwtDecode(token);
  console.log("Logged in user:", decoded.sub);
   }
 const serverUrl = sessionStorage.getItem("serverUrl");

console.log("Server URL from storage:", sessionStorage.getItem("serverUrl"));
// const serverUrl=localStorage.getItem("serverUrl")
console.log("Token:", sessionStorage.getItem("token"));



///..........enterprise...................................

 useEffect(()=>{

    if(!token) return

    axios.get(`${serverUrl}/enterprises`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const data=Array.isArray(response.data)? response.data : [response.data];
        setEnterprise(data)
        setEid(data[0]?.eid)
        setEname(data[0]?.name)
        console.log("enterprise name",data[0]?.name)
        console.log('enterprise eid',data[0]?.eid)
        console.log("enterprise data",data)

    })

    .catch((err)=>{
        console.log("error in enterprise get",err?.response?.data)
        toast.error("error in enterprise get")
    })

  },[token]) 



  //// get bussiness unitss.....................................


  useEffect(()=>{

   if(!eid) return
    
    axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const data=Array.isArray(response.data)? response.data : [response.data];
        setBussinessunits(data)
        // setEid(data[0]?.eid)
        // console.log("enterprise name",data[0]?.name)
        // console.log('enterprise eid',data[0]?.eid)
        console.log("bussiness data",data)

    })

    .catch((err)=>{
        console.log("error in enterprise get",err?.response?.data)
        toast.error("error in enterprise get")
    })


  },[eid])


  //// select bussiness unit................................................
  const selectBussinessUnit=(bu)=>{


    console.log("selected bussiness unit",bu)
    console.log("selected bussines sunit",bu.buid)

    dispatch(setBusinessUnitId(bu?.buid || ""));
    dispatch(setBusinessUnitName(bu?.name || ""));
    navigate(`/lead/dashboard`)
    

  }


  /// select bussiness unit for enterprise admin..........................

  

  return (


   
 
    <div className='bussinessTail'>

         <h1>Enterprise :{ename} </h1>
         <h2>Select A Bussiness Unit</h2>

         <button id='add-bu' onClick={()=>{navigate("/bussinessunit")}}>+ Add Bussiness Unit</button>

          <Container>
                <Row className='g-4'>


                <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                <Card className="employee-card" style={{width:"16rem"}}>
                    <Card.Body className="d-flex flex-column justify-content-center align-items-center">
                    
                    <h5>EMPLOYEE</h5>

                    <Button className="bu-select" onClick={()=>{navigate("/add/employee")}}>Select</Button>

                    </Card.Body>
                </Card>
                </Col>

                 


                <Col xs={12} sm={6} md={4} lg={3} className="mb-3">
                <Card className="employee-card" style={{width:"16rem"}}>
                    <Card.Body className="d-flex flex-column justify-content-center align-items-center">
                    
                    <h5>Enterprise Review</h5>

                    <Button className="bu-select" onClick={()=>{navigate("/enterprise")}}>Select</Button>

                    </Card.Body>
                </Card>
                </Col>

                    {bussinessunits.map((bu) => (
                    <Col key={bu.buid} xs={12} sm={6} md={4} lg={3} className="mb-4" >
                        
                        <Card className="bu-card text-center" style={{width:"16rem"}}>
                        
                        <div className="icon-wrapper">
                            <FaBuilding size={30} />
                        </div>

                        <Card.Body>
                            <Card.Title>{bu.name}</Card.Title>
                            <Card.Text>{bu.description}</Card.Text>

                            <Button
                            variant="primary" style={{width:"130px"}}
                            onClick={() => selectBussinessUnit(bu)}
                            >
                            Select
                            </Button>
                        </Card.Body>

                        </Card>

                        

                    </Col>
                    ))}

                            {/* ✅ ADD EMPLOYEE CARD INSIDE GRID */}
                

                </Row>
                </Container>

        


    </div>
  )
}

export default EnterpriseLoginTail