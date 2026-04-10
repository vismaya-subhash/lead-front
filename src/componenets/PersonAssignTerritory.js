import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios';
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import './PersonAssignTerritory.css'
import LeadDashNav from './LeadDashNav';


import { useSelector } from "react-redux";


const PersonAssignTerritory = () => {

  
const token=sessionStorage.getItem("token")

const serverUrl=sessionStorage.getItem("serverUrl")
// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;
const navigate=useNavigate();

const[territories,setTerritories]=useState([])


const[empId,setEmpId]=useState("")
const[selectedEmployee,setSelectedEmployee]=useState({})
const[empname,setEmpname]=useState("")
const[employees,setEmployees]=useState([])

const [enterprise,SetEnterprise]=useState({})
const [eid,setEid]=useState("")
const[ename,setEname]=useState("")

const[bussiness,setBussiness]=useState([])

const[show,setShow]=useState(false)

const [bussinessunit,setBussinessunit]=useState([])
const [buid,SetBuid]=useState(null)
const [rid,SetRid]= useState(null)
const [cid,SetCid]=useState(null)
const [zid,SetZid]=useState(null)
const [sid,SetSid]=useState(null)
const [did,SetDid]=useState(null)
const[tid,SetTid]=useState(null)

    const [region,SetRegion]=useState([])
    const [country,SetCountry]=useState([])
    const [zone,SetZone]=useState([])
    const[state,SetState]=useState([])
    const [district,SetDistrict]=useState([])
    
    const [activeInp,SetActiveInp]=useState([])

    const [selectedTerritories, setSelectedTerritories] = useState([]);

    const [buExist,setBuExist]=useState(false)

    const[existBuName,setExistBuName]=useState(false)

    const[buNull,setBuNUll]=useState(false)

    const[assignedTerritories,setAssignedTerritories]=useState([])

    const[existTerritories,setExistTerritories]=useState([])

const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;

 
 useEffect(()=>{

  if(!token) return;
   
  axios.get(`${serverUrl}/enterprises`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response)=>{
    const value=Array.isArray(response.data)?response.data:[response.data]
    console.log("enterprise",value)
    SetEnterprise(value)
    const name=value[0]?.name;
    console.log("enterprise name",name)
    setEname(name)
    setEid(value[0]?.eid)
  })
  .catch((err)=>{
    console.log("error in enterprise get",err?.response?.data)
    toast.error("error in entrprise get")
  })

 },[token])
   

/// get bussiness unitss...................................


 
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
    const bu=Array.isArray(response.data)? response.data:[response.data]
    setBussinessunit(bu)
    SetBuid(bu[0]?.buid)
    console.log("bussiness unit in employee under bu",bu[0]?.buid)
    console.log("busssiness units under enterprise in employee unde bu",bu)
    // localStorage.setItem("bussinessunit",JSON.stringify(bu))
     
    // alert("bussiness units got")
  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
    toast.error("error in bussiness unit fetching")
  })

},[eid,decodedBuid,token])

//......get ALL employees...............................................


//........fetch employess full.....................................................
useEffect(()=>{
    if (!eid) return; // wait until eid is set

  //   let url = "";

  //  if (decodedBuid) {
  //     url = `${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}/employees`;
  //     } else{
  //       url=`${serverUrl}/enterprises/${eid}/employees`
  //     }

   let url = `${serverUrl}/enterprises/${eid}/employees`;

   if (decodedBuid) {
      url = `${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}/employees`;
  
    } else if(buid){
     url=`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/employees`
     }


    axios.get(url,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })

    .then((response)=>{
      // alert("employyes get")
      setEmployees(Array.isArray(response.data)? response.data:[response.data])
      console.log("person get..",response.data)
    })
    .catch((err)=>{
        console.log("error in person fetch",err?.response?.data)
        toast.error("error in person fetch...")
    })

},[eid,decodedBuid,buid])



//....onChange employeee set......................

  const onChangeEmployeeSelect=(e)=>{
    
    const{name,value}=e.target;

    const selectEmployeeId=value;
    console.log("select employeee",selectEmployeeId)
    setSelectedEmployee(selectEmployeeId)
    setEmpId(selectEmployeeId)
    setShow(true)

    
     const employee=employees.find(e=>e.empId===selectEmployeeId);
    console.log("select employee object",employee)

      if (!employee) {
      console.log("Employee not found");
      return;
    }


   
    const employeename = `${employee.firstName || ""} ${employee.middleName || ""} ${employee.lastName || ""}`.trim();


   console.log("select employee object", employee);

  

   setEmpname(employeename)
   console.log("select employee name",employeename)

 // Reset previous state
    setBuExist(false);
    setExistBuName("");
    const bussinesOfEmp=employee.buid;
    console.log("bussiness unit of select employee",bussinesOfEmp)
  
    if (bussinesOfEmp && bussiness.length > 0) {

    const buOfSelectEmployee = bussiness.find(bu => bu.buid === bussinesOfEmp);

    console.log("bussiness of employy assigned", buOfSelectEmployee);

    if (buOfSelectEmployee) {
      setBuExist(true);
      setExistBuName(buOfSelectEmployee.name);
      SetBuid(buOfSelectEmployee.buid);
    }
    else{
      setBuNUll(true)
    }
  }


}


//........bussines unit fetch..........................
// useEffect(()=>{
  
//   const bdata=JSON.parse(localStorage.getItem("bussinessunit"))
//   setBussiness(bdata)
//   console.log("bussiness units",bdata)


// },[])


useEffect(()=>{
  if(!eid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const bu=Array.isArray(response.data)? response.data:[response.data]
    setBussiness(bu)
   
  })
  .catch((err)=>{
    console.log("error",err?.response?.data)
    toast.error("error in bussiness unit fetching")
  })

},[eid])

//............onChange bussines select.............

const onChangeBussinessSelect=(e)=>{
  const{name,value}=e.target;
  const selectBussiness=value;
  console.log("select business unit",selectBussiness)
  SetBuid(selectBussiness)
}


//.........fetch region under u...................


useEffect(()=>{

  if( !eid || !buid) return;

  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
    headers:{
      Authorization: `Bearer ${token}`
    }
  })
  .then((response=>{
    const rvalue=Array.isArray(response.data)? response.data:[response.data] || []
    SetRegion(rvalue)
  }))
  .catch((err)=>{
    console.log("error",err?.response?.data)
  })
}, [eid,buid])

//.......onChange region select...................................................

const onChangeRegionselect=(e)=>{

  const{name,value}=e.target;
  const selRegion=value;
  console.log("select region",selRegion)
  SetRid(selRegion)

}

//..........fetch countries..........................................................


// ................Country fetch.....................................................

useEffect(()=>{

  if( !eid || !buid || !rid) return;

  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    SetCountry(Array.isArray(response.data)? response.data:[response.data] || [])
  })
  .catch((err)=>{
    console.log("error in country fetching",err?.response?.data)
  })
},[eid,buid,rid])

//.......onChange Country................

const onChangeCountry=(e)=>{
  const{name,value}=e.target;
  const selCountry=value;
  console.log("selected country",selCountry)
  SetCid(selCountry)
}


//.......fetch zone...................

useEffect(()=>{

  
const fetchZone = async()=>{
  try {

     if( !eid || !buid || !rid || !cid) return;

    const zoneResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    SetZone(Array.isArray(zoneResponse.data)?zoneResponse.data:[zoneResponse.data] || [])

  } catch (error) {
    console.log("error in zone fetch...")
  }
}
fetchZone();
},[eid, buid, rid, cid])



//.....omChange zone select.........................

const onChangeZoneSelect=(e)=>{
const{name,value}=e.target
const selZone=value;
console.log("selected zone",selZone)
SetZid(selZone)
}


///.......fetch state............................................


useEffect(()=>{
 
const fetchState = async()=>{
  try {

     if( !eid || !buid || !rid || !cid || !zid) return;

    const stateResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    SetState(Array.isArray(stateResponse.data)?stateResponse.data:[stateResponse.data] || [])

  } catch (error) {
    console.log("error in state fetch...")
  }
}
fetchState();
},[eid, buid, rid, cid, zid])


//....oNchange  State select...............

const onChangeStateSelect=(e)=>{
const {name,value}=e.target;
const selState=value;
console.log("selected state",selState)
SetSid(selState)
}


/////////....fetch district...........................


//...........District fetch...............................................................

useEffect(()=>{

  const districtFetch = async()=>{

    try {
           if( !eid || !buid || !rid || !cid || !zid || !sid) return;

    const districtResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states/${sid}/districts`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    SetDistrict(Array.isArray(districtResponse.data)? districtResponse.data: [districtResponse.data] || [])
    } catch (error) {
      console.log("error",error?.response?.data)
    }

  }
  districtFetch();
},[eid, buid, rid, cid, zid,sid])



//..........onChange District select....................

const onChangeDistrcitSelect=(e)=>{

  const{name,value}=e.target;
  const selDistrcit=value;
  console.log("selected district",selDistrcit)
  SetDid(selDistrcit)
}

//..................territoryfetch,...........................


useEffect(()=>{

  const TerritoryFetch = async()=>{

    try {
           if( !eid || !buid || !rid || !cid || !zid || !sid || !did) return;

    const TeritoryResponse=await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states/${sid}/districts/${did}/territories`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    setTerritories(Array.isArray(TeritoryResponse.data)? TeritoryResponse.data: [TeritoryResponse.data] || [])
    } catch (error) {
      console.log("error",error?.response?.data)
    }

  }
  TerritoryFetch();
},[eid, buid, rid, cid, zid,sid,did])


//.......onChange territory ..............

const onChangeTerritorySelect = (e) => {
  const tid = e.target.value;
  console.log("selected terittories",tid)
  
  setSelectedTerritories(prev => {
    if (!Array.isArray(prev)) return [tid];

    return prev.includes(tid)
      ? prev.filter(id => id !== tid)
      : [...prev, tid];
  });
};


// const onChangeTerritorySelect = (e) => {
//   const tid = e.target.value;

//   setSelectedTerritories(prev =>
//     prev.includes(tid)
//       ? prev.filter(id => id !== tid)
//       : [...prev, tid]
//   );
// };
const handleSelectAll = (e) => {
  if (e.target.checked) {
    const allTids = territories.map(t => t.tid);
    console.log("Selected territory IDs:", allTids);
    setSelectedTerritories(territories.map(t => t.tid));
  } else {
    setSelectedTerritories([]);
  }
};


//.................assign territory.................................

const AssignTerritory= async(e)=>{

  

 e.preventDefault();

 try {
  

  if (!selectedEmployee) { toast.warning("Select employee"); return; }
  if (selectedTerritories.length === 0) { toast.warning("Select at least one territory"); return; }

 // <-- wrap in object
const payload = { territories: selectedTerritories };

  const assignResponse= await axios.put(`${serverUrl}/enterprises/${eid}/employee/${empId}/territories`,payload,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  toast.success("assign territory sucessfulyy")
  
 } catch (error) {
  toast.error("error in territory assign")
  console.log("error in territory assign",error?.response?.data)
  
 }

}



/// fetch exist employees under the territory...............................

useEffect(()=>{

  const EmployeeFetchUnderTerritory = async()=>{

    try {
           if( !eid || !empId) return;

    const TeritoryResponse=await axios.get(`${serverUrl}/enterprises/${eid}/employees/${empId}/territories`,{
      headers:{
        Authorization : `Bearer ${token}`
      }
    })

    console.log("exist territories",TeritoryResponse.data)

    setExistTerritories(Array.isArray(TeritoryResponse.data)? TeritoryResponse.data: [TeritoryResponse.data] || [])
    } catch (error) {
      console.log("error",error?.response?.data)
    }

  }
  EmployeeFetchUnderTerritory();
},[eid, empId])


  return (
    <div>
      <LeadDashNav/>

    <div className='employeeDiv'>
    <label className='labelEmployee'>Choose employeee</label> <br></br>

      {
        employees&&(
          <select className='employeeDrop' onChange={onChangeEmployeeSelect}>
          <option>-----Select employees----</option>
          {
            employees.map((emp)=>(
              <option key={emp.id} value={emp.empId}>{`${emp.firstName || ""} ${emp.middleName || ""} ${emp.lastName || ""}`}</option>
            ))
          }
          </select>
        )
      }


      {
        show && selectedEmployee &&(
          
          <table className='assignTable'>
            <tbody>
            <tr>
              {/* <th></th>
              <th></th> */}
            </tr>
            <tr>
              <td className='label-empName' >Employeee</td>
              <td style={{ textAlign: 'center',fontWeight:'bold' }} className='label-empName'>{empname}</td>
            </tr>
            <td colSpan="2" style={{ textAlign: 'center',fontWeight:'bold',height:"40px" }}> <label>Assisgn territoty</label>
            </td>
           
            <tr>
              <td className='label-tabel'>Bussiness Unit</td>
              <td>

                {
                    buExist ? (

                     <p style={{marginTop:"10px"}}>{existBuName}</p>
                    
                  ): (
                    <label style={{color:"red"}}>Bussiness unit not assigned</label>
                  )
              // :(
                
              //     <select onChange={onChangeBussinessSelect} className='drop-tabel'>
              //       <option>---Select Bussiness Unit----</option>
              //       {
              //         bussiness.map((bu)=>(
              //           <option key={bu.id} value={bu.buid}>{bu.name}</option>
              //         ))
              //       }
              //     </select>

              // )
              }
              
            </td>
            </tr>

            <tr>
              <td  className='label-tabel'>Region</td>
              <td>
              <select onChange={onChangeRegionselect} className='drop-tabel'>
                <option>------Select Region--------</option>
                {
                  region.map((re)=>(
                    <option key={re.id} value={re.rid}>{re.name}</option>
                  ))
                }
              </select>
              </td>
            </tr>

            <tr>
              <td  className='label-tabel'>Country</td>
              <td>
                <select onChange={onChangeCountry} className='drop-tabel'>
                  <option>---Select Country----------</option>
                  {
                    country.map((c)=>(
                      <option value={c.cid} key={c.id}>{c.name}</option>
                    ))
                  }
                </select>
              </td>
            </tr>

            <tr>
              <td  className='label-tabel'>Zone</td>
              <td>
                <select onChange={onChangeZoneSelect} className='drop-tabel'>
                  <option>--------Select Zone-----</option>
                  {
                    zone.map((z)=>(
                      <option value={z.zid} key={z.id}>{z.name}</option>
                    ))
                  }
                </select>
              </td>
            </tr>

            <tr>
              <td  className='label-tabel'>State</td>
              <td>
                <select onChange={onChangeStateSelect} className='drop-tabel'>
                  <option>--------Select State--------</option>
                  {
                    state.map((s)=>(
                      <option value={s.sid} key={s.id}>{s.name}</option>
                    ))
                  }
                </select>
              </td>
            </tr>

            <tr>
              <td  className='label-tabel'>District</td>
              <td>
                <select onChange={onChangeDistrcitSelect} className='drop-tabel'>
                  <option>------Select District---------</option>
                  {
                    district.map((d)=>(
                      <option value={d.did} key={d.id}>{d.name}</option>
                    ))
                  }
                </select>
              </td>
            </tr>


            <tr>
              <td  className='label-tabel'>Territory</td>
    
                   <td>
                {/* Show Select All ONLY if territories exist */}
                {territories.length > 0 && (
                  <label className="territory-item territory-select-all">
                    <input type="checkbox" checked={ selectedTerritories.length === territories.length &&territories.length > 0}
                      onChange={handleSelectAll}/> {" "}Select All
                  </label>
                )}

              {/* Individual Territories */}
              {territories.map((t) => (
                // const alreadyAssigned = assignedTerritories.includes(t.tid);
                <label key={t.id}  className="territory-item">
                  <input
                    type="checkbox"
                    value={t.tid}
                    checked={selectedTerritories.includes(t.tid)}
                    disabled={existTerritories?.[0]?.territoryId?.includes(t.tid)}
                    onChange={onChangeTerritorySelect}
                  />
                  {" "}{t.name}
                  {existTerritories?.[0]?.territoryId?.includes(t.tid) && (
         <span style={{ color: "red", fontSize: "12px", marginLeft: "6px" }}>
        (Already assigned)
        </span>
        )}
                </label>
            ))}
            </td>

            </tr>
            
            <td colSpan="2" style={{ textAlign: 'center' ,height:"60px"}}> <button onClick={AssignTerritory} id='assignT'>Assign</button>
            </td> 
           
            <tr></tr>
          
          </tbody>
          </table>
        )
      }

      </div>  





   




    </div>
  )
}

export default PersonAssignTerritory