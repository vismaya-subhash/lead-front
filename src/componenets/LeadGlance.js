import React, { use } from 'react'
import { useEffect,useState } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import './LeadGlance.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Card from 'react-bootstrap/Card';
import { data } from 'react-router-dom';
import { type } from '@testing-library/user-event/dist/type';
import LeadDashNav from './LeadDashNav'
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import useFormNavigation from '../hooks/useFormNavigation';
import { useSelector } from "react-redux";
import { FaSearch,FaUser } from "react-icons/fa";


const LeadGlance = () => {


const navigate=useNavigate();   
const token=sessionStorage.getItem("token")
// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl");

const {containerRef,handleKeyDown}=useFormNavigation();


const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;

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

const[products,setProducts]=useState([])
const[productGroups,setProductGroups]=useState([])
const[pgid,setPgid]=useState("")
const[productTypes,setProductTypes]=useState([])
const[ptid,setPtid]=useState("")
const[productSku,setProductSku]=useState([])
const[psid,setPsid]=useState("")

const[services,setServices]=useState([])

const[sgid,setSgid]=useState("")
const[serviceGroups,setServiceGroups]=useState([])

const[stid,setStid]=useState("")
const[serviceTypes,setServiceTypes]=useState([])

const[siid,setSiid]=useState("")
const[serviceItems,setServiceItems]=useState([])
const [activeStage, setActiveStage] = useState(null);


const [searchId, setSearchId] = useState("");
const [suggestions, setSuggestions] = useState([]);
const [showDropdown, setShowDropdown] = useState(false);


  const [serviceGroupMap, setServiceGroupMap] = useState({});

const [productGroupMap, setProductGroupMap] = useState({});
const [productTypeMap, setProductTypeMap] = useState({});
const [productSkuMap, setProductSkuMap] = useState({});

const [leads, setLeads] = useState([]);
const [pageNo, setPageNo] = useState(0);
const [totalPages, setTotalPages] = useState(0);

const[tLeads,setTLeads]=useState([])
const[totalLeads,setTotalLeads]=useState(0)

const[showTable,setShowTable]=useState(false)

const[contacts,setContacts]=useState([])
const[cid,setCid]=useState(null)
const[contactMap,setContactMap]=useState([])

const[employees,setEmployees]=useState([])
const[employeeMap,setEmployeeMap]=useState([])

const [showLeadStage,setShowLeadStage]=useState(false)

const[selectedLead,setSelectedLead]=useState({})

const[currentStatus,setCurrentStatus]=useState(null)

const[leadStages,setLeadStages]=useState([])

const[leadStageMap,setLeadStageMap]=useState({})

const [movedStatus, setMovedStatus] = useState(null);

const[showFollowPop,setShowFollowPop]=useState(false)

  const[followUp,setFollowUp]=useState({
    nextFollowUp: "",
    note: ""
  });

const stageColorClasses = [
  "stage-new",
  "stage-qualified",
  "stage-negotiation",
  "stage-proposal",
  "stage-won",
  "stage-loss"
];


const[user,setUser]=useState({})
// entrprise get..........................................................................

useEffect(()=>{
if(!serverUrl || !token) return;

    axios.get(`${serverUrl}/enterprises`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then((response)=>{
     
      const data = Array.isArray(response.data) ? response.data : [response.data];
      console.log("Enterprise API response:", response.data);  // ✅ ADD THIS

     setEnterprise(data);

     const enterprise = data[0];
     console.log("enterprise id",enterprise.eid)

     
        setEid(enterprise?.eid);
        setEname(enterprise?.name);
     

      console.log("Enterprise data:", data);
      console.log("Enterprise ID:", enterprise?.eid);
      
        //  localStorage.setItem("enterprisedata",JSON.stringify(response.data))
        //  alert("data get")
    })
    .catch((error)=>{
      console.log("full errror-",error)
      console.log(" partial-errror-",error?.response)
        console.log("errror-",error?.response?.data)
        toast.error("error in enterprise get")
    })
  },[serverUrl,token])




/// bussiness unit gett...........................................



useEffect(()=>{

    if(!eid) return;

    let url=""
    if(decodedBuid){
       
       url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
     }
     else{
      url=`${serverUrl}/enterprises/${eid}/bussinessunits`
     }


    axios.get(url,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const bussinessData= Array.isArray(response.data)? response.data : [response.data];
        setBussinesses(bussinessData)
        setBuid(bussinessData[0]?.buid)
        console.log("bussiness unit in in lead galnce",bussinessData[0]?.buid)
       
        console.log("bussiness data",bussinessData)
        const bussinessName=bussinessData.name;
        setShowTable(true)
        //  console.log("bussiness name",bussinessName)
        //  setBussiness(bussinessName)
        // alert("enterprse get")
    })
    .catch((err)=>{
        toast.error("error in enterprise fetch")
        console.log("error in enterprise get",err?.response?.data)
    })
},[eid])


/// oncHange bussiness unit................................................................

// const bussinessChange=(e)=>{

//     const{name,value}=e.target;

//     const bussinessD=value;
//     setBuid(value);
//     setShowTable(true)
//     console.log("busssinesss buid",bussinessD)
// }



// onchange bussienes unit for one bussiness unit...
// useEffect(() => {
//   if (bussinesses.length === 1) {
//     setBuid(bussinesses[0].buid);
//     console.log("seelcted bussiness unit",bussinesses[0]?.buid)
//     setShowTable(true)
//   }
// }, [bussinesses]);



/// get total leads........................................................................


useEffect(()=>{




if(!eid || !buid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    setTLeads(response.data)
    console.log("total leads",response.data)
    const numOfLeads=response.data.length;
    setTotalLeads(numOfLeads)
    console.log("total leads number",numOfLeads)
  }) 
 .catch((err)=>{
  toast.error("error in total leads get")
  console.log("error in total leads get".err?.response?.data)
 })

  
},[eid,buid])

/// Lead at glance fetch.............................................................................



  const fetchLeadsAtGlance = async (stageId=null) => {
    try {

     const stageParam = stageId ? `&stage=${stageId}` : "";
      const response = await axios.get(
        `${serverUrl}/enterprises/bussinessunits/lead/glance?eid=${eid}&buid=${buid}&pageNo=${pageNo}${stageParam}`,
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      setLeads(response.data.content);
      setTotalPages(response.data.totalPages);
      console.log("lead at galnce get",response.data.content)

    } catch (err) {
      console.error("Failed to load glance leads", err);
    }
  };


useEffect(() => {
  if (!eid || !buid || !token) return;

  fetchLeadsAtGlance(activeStage);   // 🔥 important

}, [eid, buid, pageNo, activeStage]);


/// get names of products group,type and sku..................................................

useEffect(() => {
  // 1. THE GUARD: Don't run if we don't have the IDs or Token yet
  if (!eid || !buid || !token) {
    console.log("Skipping catalogue fetch: Missing eid, buid, or token");
    return;
  }

  const loadCatalogues = async () => {
    try {
      // 2. THE URL: Fixed to ensure no double slashes
      const url = `${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_catalogue`;
      
      console.log("Fetching catalogue from:", url);

      const res = await axios.get(url, {
        headers: { 
          Authorization: `Bearer ${token}` // 3. THE TOKEN: Your backend requires this!
        }
      });

      const catalogueData = res.data || [];

      // 4. THE MAP: Create the dictionary
      const nameLookup = {};
      catalogueData.forEach(item => {
        if (item.pid) {
          nameLookup[item.pid] = item.product; 
        }
      });
      
      console.log("groups",nameLookup)
      setProductGroupMap(nameLookup);
      console.log("Dictionary loaded successfully");

    } catch (err) {
      // This will tell you exactly why it failed (401, 404, etc.)
      console.error("Catalogue load error details:", err.response ? err.response.data : err.message);
    }
  };

  loadCatalogues();
}, [eid, buid, token]); // Run whenever these change



/// get all service catalogue..............................................................

useEffect(()=>{
    if (!eid || !buid || !token) {
    console.log("Skipping catalogue fetch: Missing eid, buid, or token");
    return;
  }


  const loadServiceCatalogue= async()=>{

    try {

      const response = await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/service_catalogue`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })

      const servicedata=response.data || []
      const serviceLookUp={};
 
           servicedata.forEach(s=>{
            if(s.sid){
              serviceLookUp[s.sid]=s.service;
            }
           })

      console.log("groups in service",serviceLookUp)
      setServiceGroupMap(serviceLookUp);
      console.log("Dictionary loaded successfully for servuice catalogue");

      
    } catch (error) {
      
    }

  }
loadServiceCatalogue();
},[eid,buid,token])


/// get customer contact...............................................................................

useEffect(() => {
  if (!eid || !buid) return;

  const contactLoad = async () => {
    try {
      // 1. Store the result in 'response' and use 'await'
      const response = await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/customer_contact`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // 2. Get the data from the response
      const contactData = response.data || [];
      const contactLook = {}; // This is our dictionary

      // 3. Build the dictionary
      contactData.forEach(item => {
        if (item.custId) {
          // Store full name or at least one name
          contactLook[item.custId] = `${item.first_name || ''} ${item.last_name || ''}`.trim();
        }
      });

      console.log("Contact Lookup Table:", contactLook);

      setContactMap(contactLook)
      
      // 4. Update your state (Assuming you have a state named setContactMap)
      // setContactMap(contactLook);

    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error("Error in contact fetch");
    }
  };

  contactLoad();
}, [eid, buid]);


/// get employees........................................

useEffect(()=>{

  if(!eid || !buid) return;
  const leadEmployee= async()=>{

    try {

      const response= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/employees`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })

      const employeeData=response.data|| []
      const employeeLookUp={};

      employeeData.forEach(item=>{
        if(item.empId){
          employeeLookUp[item.empId]=item.name;
        
        }
      })

      setEmployeeMap(employeeLookUp)
      console.log("employeees data",employeeLookUp)
      
    } catch (error) {
      console.log("error in employeee data loading",error?.response?.data)
    }

  }

  leadEmployee();
},[eid,buid])



// useEffect(() => {
//   if (!eid || !buid || !token) return;

//   const loadCatalogues = async () => {
//     try {
//       // 1️⃣ Product Groups
//       const gRes = await axios.get(
//         `${BASE_URL}/enterprises/${eid}/bussinessunits/${buid}/product_group`,
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       const groups = gRes.data || [];
//       setProductGroups(groups);

//       setProductGroupMap(
//         Object.fromEntries(groups.map(g => [g.pid, g.product]))
//       );

      

    // const allTypes=[];
    // for (const g of groups){
    //     if (!g.pid) continue;
    //        const typeResponse= await axios.get(`${BASE_URL}/enterprises/${eid}/bussinessunits/${buid}/product_group/${g.pid}/product_type`,{
    //     headers:{
    //         Authorization:`Bearer ${token}`
    //         }
    //     })

    //     const types=typeResponse.data || []
    //     console.log("product types",types)
        
    //     allTypes.push(...types)
    //      setProductTypes(allTypes)
 
    //  setProductTypeMap(
    //     Object.fromEntries(types.map(t=>[t.pid, t.product]))
    // )


    // }  

   

//     } catch (err) {
//       console.error("Catalogue load error:", err);
//     }
//   };

//   loadCatalogues();
// }, [eid, buid, token]);


/// lead ststus change...........................................

const leadStatusChange=(lead)=>{

    setShowLeadStage(true)
    setSelectedLead(lead)
    setLid(lead.lid)
    console.log("selected lead on stage",lead)
    const currentStatus=lead?.leadStatus;
    setCurrentStatus(currentStatus)

}



///  get the lead stages of under eid and buid.....................................................


 const fetchLeadsStage= async()=>{

   try {

  if(!eid || !buid) return;
 const response= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/lead/status`,{
    headers:{
      Authorization:`Bearer ${token}`

    }
  })
  
  // const a=Array.isArray(response.data)? response.data:[]

    const sorted=[...response.data].sort(
      (a,b)=>a.statusSequence-b.statusSequence
    );

    const sortLead={}
  
    sorted.forEach(s=>{
      sortLead[s.id]=s.statusCode
    })


   setLeadStageMap(sortLead)
   setLeadStages(sorted)  // contain sorted lead stages for that lead................
   console.log("lead stages from lead custom status",sorted)
 
   } catch (error) {
    console.log("error in lead stage get",error?.response?.data)
    toast.error("error in lead stages get")
   }



 }

useEffect(() => {
  fetchLeadsStage();
}, [eid, buid]);



/// move lead stages...................................................................................

const moveStage= async()=>{

  try {

    // find current stage.....................

    const currentStage=leadStages.find(s=> s.id === selectedLead.leadStatus)
    console.log("current stage for move",currentStage)

    const lastStage=leadStages.length-1;
    console.log("last stage",lastStage)

    if(currentStage === lastStage)
      {
      toast.warning("last stage reach ,no more move")
      console.log("last stage reached,no more move")
     }

   


    const nextStage=leadStages.find(s=>s.statusSequence===currentStage.statusSequence+1);
    console.log("next stage",nextStage)

     if (!nextStage) {
      toast.warning("Next stage not available");
      return;
     }

  const confirmWindow=window.confirm(`are you sure to move next-stage = ${nextStage.statusCode} ?stage`);

  if(!confirmWindow){
    return;
  }


  const response= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}/status`,{
    leadStatus:nextStage.id
  },{
    headers:{
      Authorization:`Bearer ${token}`
    }
    
  })
  toast.success("lead staged updated")

  // pop up update.....
   setSelectedLead(prev => ({ ...prev,leadStatus: nextStage.id }));
    setCurrentStatus(nextStage.id);

    // setMovedStatus(nextStage.id)

    // update table stage for view...

    setLeads(prev=>
      prev.map(l=> l.lid===selectedLead.lid ? {...l, leadStatus:nextStage.id} :l)
    )
    
  } catch (error) {
    console.log("error in lead stage update")
    toast.error("error in lead stage update")
  }

}

// Follow up onChange................................

const followUpOnChange=(e)=>{
  const{name,value}=e.target;
  console.log("followup data",value);
  setFollowUp(prev=>({...prev,[name]:
    name === "nextFollowUp"
        ? `${value}T00:00:00`
        : value}))

}
///  CREATE FOLLOW UP...................................................

const createFollowUp= async()=>{

  try {

    const response=await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}/follow_up`,followUp,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    toast.success("follow up stage added")
  } catch (error) {
    toast.error("error in creating follow iup stage")
    console.log("error in creating follow up stage",error?.response?.data)
  }

}


const leadCountByStage = leads.reduce((acc, lead) => {
  acc[lead.leadStatus] = (acc[lead.leadStatus] || 0) + 1;
  return acc;
}, {});




/// FETCH LOGGED IN USER NAME.......................

useEffect(()=>{

 axios.get(`${serverUrl}/current-user`,{
  headers:{
    Authorization:`Bearer ${token}`
  }
 })
 .then((response)=>{
  console.log("logged in user details",response.data)
  setUser(response.data)
 })
 .catch((err)=>{
  console.log("error in getting logged i  user details")
 })


},[token])


/// search by lead id..................

const handleSearchChange=(e)=>{
const{name,value}=e.target;
console.log("search lead value",value)
setSearchId(value)
  
}

/// search by lead iddd.......................................
useEffect(() => {

  if(!eid || !buid) return;
  if (searchId.length <= 1) {
    setSuggestions([]);
    setShowDropdown(false);
    return;
  }

  const delay = setTimeout(() => {
    axios.get(`${serverUrl}/enterprises/leads/search?query=${searchId}&eid=${eid}&buid=${buid}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => {
      setSuggestions(res.data);
      setShowDropdown(true);
      console.log("API SUCCESS:", res.data);
    })
    .catch(err => console.log(err));
  }, 400); // ⏱ delay

  return () => clearTimeout(delay); // 🔥 cancel previous call

}, [searchId,eid,buid]);


const handleSelect = (lead) => {
  setSearchId(lead.lid);     // fill input only
  setSuggestions([]);
  setShowDropdown(false);
};


const handleSearchClick = () => {
  if (!searchId) return;

  axios.get(`${serverUrl}/enterprises/leads/search?query=${searchId}&eid=${eid}&buid=${buid}`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  .then(res => {
    setLeads(res.data);   // 🔥 update table here
    setShowDropdown(false);
  })
  .catch(err => console.log(err));
};

  return (
    <div className='glance-div' >
      <LeadDashNav/>

    <div className='lead-glance'>
       
        <div className='lead-glance-div'>
                <p className='lead-glance-name'>Lead At a Glance</p>
                {/* <label className='lead-enterprise-label'>Enterprise</label> */}
                <label className='lead-enterprise-name'>{ename}</label>
                <label className='lead-enterprise-name1'>/</label>

                {/* <label className='lead-bu-label'> Bussiness Unit </label>  */}
                       
                       
             {/* <select className='lead-bu-name' value={buid} onChange={bussinessChange}>
                {bussinesses.length> 1 && (
            
                        <option value="">  -----Select Business Unit----</option>
                 )}
                   {bussinesses.map((bu) => (
                            <option key={bu.buid} value={bu.buid}>{bu.name} </option>
                     ))}
                 </select> */}

                     {bussinesses.length > 0 && (
                        <input className='lead-bu-name' placeholder='bussiness' value={bussinesses[0]?.name || ""} readOnly/>
                      )}
                                

                    {/* <button className="btn btn-primary">
  Click Me
</button> */}
        </div>

    </div>

   
      

      <div className='profile'>
        <label><FaUser /></label>
        <label>{user.userName}  #</label>
        <label>{user.userId}</label>
      </div>



        <div className='Card-container-fluid'>

        <div className="card-wrap">
        {/* TOTAL LEADS CARD (keep this) */}
        {/* <Card className="customCard" style={{ width: '11rem', height: '9rem' }}>
          <Card.Body>
            <Card.Title className="customCard-title">🧾 Total Leads </Card.Title>
            <Card.Subtitle className="totalLeadNo">{totalLeads}</Card.Subtitle>
          </Card.Body>
        </Card> <br></br> */}

        {/* DYNAMIC STAGE CARDS */}
        {/* {leadStages.map((stage, index) => (
          <Card
            key={stage.id}
            // className={`customCard ${stageColorClasses[index % stageColorClasses.length]}`}
            style={{ width: '11rem', height: '9rem' }}
          >
            <Card.Body>
              <Card.Title className="customCard-title">
                {stage.statusCode}
              </Card.Title>

              <Card.Subtitle className="totalLeadNo">
                {leadCountByStage[stage.id] || 0}
              </Card.Subtitle>
            </Card.Body>
          </Card>
        ))} */}


        <div className="stage-navbar">
          {/* <Card className="customCard" style={{ width: '11rem', height: '9rem' }}>
          <Card.Body>
            <Card.Title className="customCard-title">🧾 Total Leads </Card.Title>
            <Card.Subtitle className="totalLeadNo">{totalLeads}</Card.Subtitle>
          </Card.Body>
        </Card>  */}
        <button
            className={`stage-tab ${activeStage === null ? "active-stage-tab" : ""}`}
          onClick={() => {
            setActiveStage(null);   // 🔥 important
            setPageNo(0);
          
          }}
            // className={`stage-tab ${activeStage === stage.id ? "active-stage-tab" : ""}`}
          
          >All {totalLeads}</button>
        {leadStages.map(stage => (
          <button
            key={stage.id}
            className={`stage-tab ${activeStage === stage.id ? "active-stage-tab" : ""}`}
            onClick={() => {
              setActiveStage(stage.id);
              setPageNo(0);
              
            }}
          >
            {stage.statusCode} ({leadCountByStage[stage.id] || 0})
          </button>
        ))}
      </div>




        </div>

          <div className='search'>
            <input className='serchById' placeholder='Search By Lead Id'
            onChange={handleSearchChange}
            value={searchId}     
            
            ></input>
            <button id='serchById' onClick={handleSearchClick}> <FaSearch className="search-icon" /> Search</button>
          
            {
              showDropdown && suggestions.length>0 &&(
                <div className='lead-dropdown'>
                  {suggestions.map((lead,index)=>(
                    <div
                        key={index}
                        className="dropdown-item"
                        onClick={() => handleSelect(lead)}
                      >
                        {lead.lid}
                      </div>
                  ))}
                </div>
              )
            }
          
          
          
          </div>


          {
            leads && showTable &&(

              <div className='table-wrapper'>

        <table className="lead-table">
          <thead>
            <tr>
              <th>Lead ID</th>
              <th>Lead For</th>
              
              <th>Product/Service Group</th>
              <th>Product/Service Type</th>
              <th>Product/Service Item</th>
              <th>Lead Stage</th>
              <th>Customer Name</th>
              <th>Employee Assign</th>
              <th>Created Time</th>
              <th>Follow Up</th>
              {/* <th>Edit</th> */}
            </tr>
          </thead>

        <tbody>
          {leads.map(l => (
            <tr key={l.lid}>
              <td><Link to='/leads/review' state={{eid:l.eid, buid:l.buid, lid:l.lid}}>{l.lid}</Link></td>
              <td>{l.leadFor === "P" ? "Product" : "Service"}</td>

            {/* Look up the Group Name */}
              <td>
            {l.leadFor === "P" 
              ? (productGroupMap[l.productGroup] || l.productGroup) 
              : (serviceGroupMap[l.serviceGroup] || l.serviceGroup) || ""}
          </td>
              
              {/* Look up the Type Name */}
              <td>{
                l.leadFor==="P"
                ?(productGroupMap[l.productType] || l.productType || "" )
                :(serviceGroupMap[l.serviceType] || l.serviceType || "")}
                
              </td>
              
              {/* Look up the SKU/Item Name */}
              <td>{l.leadFor=="P"
              ?(productGroupMap[l.productSku] || l.productSku || "" )
              :(serviceGroupMap[l.serviceItem] || l.serviceItem|| "")
                }</td>
                <td><button id='lead-status-btn' onClick={()=>leadStatusChange(l)}>{leadStageMap[l.leadStatus] || "----"}</button></td>
              <td>{contactMap[l.contactId]}</td>
              <td>{employeeMap[l.employeeId] || "Not Assigned..."}</td>
              <td>{new Date(l.created_at).toLocaleString()}</td>
              <td><button className="followup-btn" onClick={()=>{ setLid(l.lid);  setShowFollowPop(true)}}>📅 Follow-up</button></td>
              {/* <td><button type='button' id='edit-lead' onClick={()=>navigate("/leads/review",{state:{eid,buid,lid:l.lid}})}>Edit</button></td> */}
            </tr>
          ))}
        </tbody>
        </table>

        {
          showLeadStage &&(
          <div className='leadChangePopUp'>

          <button onClick={()=>setShowLeadStage(false)} id='close-lead-stage'>x</button>
          
              <div>
                <label className='current-lead'>Lead For: {selectedLead.leadFor === "P" ? "Product" : "Service"}</label> <br></br>
              <label className='current-stage'>Current Stage: {leadStageMap[currentStatus]}</label> <br></br>
              

          
          <div className="stage-container">
              {
                leadStages.map((ls,index)=>(
                  <button className={`stage-btn ${stageColorClasses[index % stageColorClasses.length]}`}>
                    <span className="stage-number">{index + 1}</span>
                    {ls.statusCode}</button>
                ))
              } <br></br>
          </div>
              <button id='move-next' onClick={moveStage}>Move To Next Stage -></button>
                      {/* <label className='moved-stage'>
                    Moved To: {leadStageMap[movedStatus]}
                  </label>  */}

                      {/* <button
                  disabled={}
                  onClick={() => }
                >
                  Next ▶
                </button> */}

              </div>

        

        </div>
          )
        }


{/* show..pop up for follow up.................................... */}

{
  showFollowPop &&(
    <div className='followUp-div'> 

      <label className='label-followup-title'>Add follow up </label> <br></br>
      <button onClick={()=>setShowFollowPop(false)} id='followup-close'>✖</button>
    
      <label className='label-followup'>Follow Up Date</label>
      <input type='date' name='nextFollowUp' value={followUp.nextFollowUp ? followUp.nextFollowUp.split("T")[0] : ""} className='input-followup' onChange={followUpOnChange}></input> <br></br>

      <label className='label-followup'>Add Note</label> 
      <textarea  name='note' className='input-followup' value={followUp.note || ""}  onChange={followUpOnChange}></textarea> <br></br>

      <button type='button' id='followup-cancel' onClick={()=>{setFollowUp({})}}>Cancel</button>
      <button id='followup-save' onClick={createFollowUp}>Save</button>


    </div>
  )
}




  </div>      
    )
  }
 
    <div className="pagination">
      <button disabled={pageNo === 0} onClick={() => setPageNo(prev => prev - 1)} >
         ‹ </button>

      <span>
        Page {pageNo + 1} of {totalPages}
      </span>

      <button disabled={pageNo + 1 === totalPages} onClick={() => setPageNo(prev => prev + 1)} >
         ›</button>
  </div>

    </div>



    </div>
  )
}

export default LeadGlance