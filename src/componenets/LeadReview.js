import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import LeadDashNav from './LeadDashNav'
import { useParams,useLocation} from 'react-router-dom'
import './LeadReview.css'
import { Alert } from 'bootstrap'
import { isDisabled } from '@testing-library/user-event/dist/utils'
const LeadReview = () => {
 

    const token=sessionStorage.getItem("token")
    // const PORT=process.env.REACT_APP_BACKEND_PORT;
    // const BASE_URL=process.env.REACT_APP_BASE_URL;

  const serverUrl=sessionStorage.getItem("serverUrl")

    const navigate=useNavigate();
    
    const role = sessionStorage.getItem("role");
    console.log("role of logged in user ",role)
    const userBuid = sessionStorage.getItem("buid");
    console.log("buid of logged in user ",userBuid)

 

    const {state}=useLocation();
  
    useEffect(()=>{
      if(state?.eid){
        setEid(state.eid)
      }

      if(state?.buid){
        setBuid(state.buid)
      }

      if(state?.lid){
        setLid(state.lid)
      }
    },[state])
    
    const[enterprise,setEnterprise]=useState([])
    const[eid,setEid]=useState('')
    const[ename,setEname]=useState("")
    
    const[bussinesses,setBussinesses]=useState([])
    const[bussiness,setBussiness]=useState({})
    const[buid,setBuid]=useState("")

    const[leads,setLeads]=useState([])
    const[lid,setLid]=useState("")


    const[territories,setTerritories]=useState([])
    const[tid,setTid]=useState("")

    const[employees,setEmployees]=useState([])
    const[empid,setEmpid]=useState("")

    const[showStage,setShowStage]=useState(null)

    const[selectLead,setSelectLead]=useState({})

    const[showFollow,setShowFollow]=useState(false)
    const[showFollowStatus,setShowFollowStatus]=useState(false)
    const[followUp,setFollowUp]=useState({
      nextFollowUp:"",
      note:""
    })

    const[allFollowUps,setAllFollowUps]=useState([])
    


    const[leadType,setLeadType]=useState([])

    const[serviceCatalogue,setServiceCatalogue]=useState([])
    const[groupMap,setGroupMap]=useState({})
    const[typeMap,setTypeMap]=useState({})
    const[itemMap,setItemMap]=useState({})

    const[productCatalogue,setProductCatalogue]=useState([])
    const[pgroupMap,setPgroupMap]=useState({})
    const[ptypeMap,setPtypeMap]=useState({})
    const[pskuMap,setPskuMap]=useState({})

    const[enterpriseMap,setEnterpriseMap]=useState({})
    const[bussinessMap,setBussinessMap]=useState({})

    const[leadMap,setLeadMap]=useState({})
    
    const[territoryMap,setTerritoryMap]=useState({})
    const[contactMap,setContactMap]=useState({})
    const[employeeMap,setEmployeeMap]=useState({})

   
useEffect(()=>{
   if (!state) return;
  
    if (state.eid) setEid(state.eid);
  if (state.buid) setBuid(state.buid);
  if (state.lid) setLid(state.lid);

  console.log("location state:", state);

 
},[state])
 useEffect(() => {
  if (selectLead?.territoryId) {
    setTid(selectLead.territoryId);
  }
}, [selectLead]);
/// get enterprises .......................................................

useEffect(()=>{

const loadEnterprise= async()=>{
  try {
    
      const response= await axios.get(`${serverUrl}/enterprises`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })

      // alert("enterprise data get")
      const eData=response.data;
      const eMap={};
      setEnterprise(response.data)

      eData.forEach(x=>{
        if(x.eid){
          eMap[x.eid]=x.name
        }
      })

      setEnterpriseMap(eMap)
      console.log("enterprise data",response.data)
      
    

  } catch (error) {
    // alert('alert in enterprise get')

    console.log("error in enterprise data get",error?.response?.data)   
  }
}
loadEnterprise();
  
},[])


/// get bussiness units.................................................

useEffect(()=>{
  if(!eid) return;
  
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const data=Array.isArray(response.data)? response.data : [response.data];
    setBussinesses(data)

    const bMap={};

    data.forEach(x=>{
      if(x.buid){
        bMap[x.buid]=x.name
      }
    })

    setBussinessMap(bMap);


  })
  .catch((err)=>{
    toast.error("error in bussiness unit get")
    console.log("error in bussiness unit get",err?.response?.data)
  })
},[eid])


// useEffect(()=>{
//     const bussinessName=bussinesses.find(bu=>bu.buid===buid)
//     console.log("bussiness unit",bussinessName)
//     const bName=bussinessName?.name
//     setBuids(bName)
// })


/// GET ALLL LEADS..under eid and buid........................................................


  
useEffect(()=>{
  if(!eid || !buid) return;

  const checkLeads= async()=>{

    try {
      
   const response= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
   })

  setLeads(response.data.length>0)
  console.log("leads under the selected enterprise and businessunits",response.data) 


    } catch (error) {
      
    }
  }
  checkLeads();
},[eid,buid])



/// GET  LEADS..under eid and buid  and lid.................................................................



useEffect(()=>{ 

  if(!eid || !buid || !lid) return;

  const selectedLead= async()=>{

    try {
      
   const leadResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}`,{
    
    headers:{
      Authorization:`Bearer ${token}`
    }
   })

  setSelectLead(leadResponse.data)
  console.log("leads under the selected enterprise and businessunits and lead",leadResponse.data) 


    } catch (error) {
      
    }
  }
  selectedLead();
},[eid,buid,lid])



/// get lead type(product/service).......................................................


 
useEffect(()=>{
  if(!eid || !buid) return;
  axios.get(`${serverUrl}/master/code?name=lead/values`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const leads=Array.isArray(response.data)? response.data : response.data.codeValues || [];
    setLeadType(leads)
    
   const lmap={};

   leads.forEach(item=>{
    if(item.storeValue){
      lmap[item.storeValue]=item.codeValue
    }
   })

    console.log("lead type",lmap)
    setLeadMap(lmap)
    
  })
  .catch((err)=>{
    toast.error("error in lead for fetch")
    console.log("error in lead type for fetch",err?.response?.data)
  })
},[eid,buid])



/// GET SERVICE CATALOGUE......................................................................

useEffect(()=>{
  if(!eid || !buid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/service_catalogue`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const serviceCatalogue=Array.isArray(response.data)? response.data : response.data || [];
    setServiceCatalogue(serviceCatalogue)
    
    console.log("service Catalogue",serviceCatalogue)

    const GroupMap={};
    const TypeMap={};
    const ItemMap={};

    serviceCatalogue.forEach(element => {

      if(element.classification==="SG"){
        GroupMap[element.sid]=element.service;
      }

      
      if(element.classification==="ST"){
        TypeMap[element.sid]=element.service;
      }

      
      if(element.classification==="SI"){
        ItemMap[element.sid]=element.service;
      }

      setGroupMap(GroupMap)
      setTypeMap(TypeMap)
      setItemMap(ItemMap)
      console.log("groups of service ",GroupMap)
      console.log("type of service ",TypeMap)
      console.log("item of service ",ItemMap)
      });
    
  })
  .catch((err)=>{
    toast.error("error in service catalogue for fetch")
    console.log("error in servuce catalogue fetch",err?.response?.data)
  })


},[eid,buid])



/// fetch product catalogue...........................................................


useEffect(() => {
 
  if (!eid || !buid || !token) {
    console.log("Skipping catalogue fetch: Missing eid, buid, or token");
    return;
  }

  const loadCatalogues = async () => {
    try {
    
      const url = `${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_catalogue`;
      
      console.log("Fetching catalogue from:", url);

      const res = await axios.get(url, {
        headers: { 
          Authorization: `Bearer ${token}` 
        }
      });

      const catalogueData = res.data || [];

      setProductCatalogue(catalogueData)
      console.log("product catalogue",catalogueData)

    
      const groupLookup = {};
      const typeLookup = {};
      const skuLookup = {};

      catalogueData.forEach(item => {

        if (item.classification==="PG") {
          groupLookup[item.pid] = item.product; 
        }

        if(item.classification==="PT"){
          typeLookup[item.pid]=item.product;
        }

        if(item.classification==="PS"){
          skuLookup[item.pid]={
              name: item.product,
              description: item.description
            };
        }

        });
       setPgroupMap(groupLookup);
       setPtypeMap(typeLookup);
       setPskuMap(skuLookup);

       console.log("product group",groupLookup);
       console.log("product type",typeLookup);
       console.log("product sku",skuLookup);
       
      console.log("Dictionary loaded successfully");

    } catch (err) {
      
      console.error("Catalogue load error details:", err.response ? err.response.data : err.message);
    }
  };

  loadCatalogues();
}, [eid, buid, token]); 




/// fetch all employees.. under the territory....................................................

useEffect(()=>{
  if(!eid || !buid || !tid) return
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/territory/${tid}/employees`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })

  .then((response)=>{
    const employeedata=Array.isArray(response.data)? response.data : [response.data];
    setEmployees(employeedata);
     console.log("employees",employeedata)
    const eMap={};

    employeedata.forEach(item=>{
      if(item.empId){
        eMap[item.empId]=item.name;
      }
    })

    setEmployeeMap(eMap)
 })

  .catch((err)=>{
    console.log("error in employee fetch")
    toast.error("error in employee data get")
  }) 

},[eid,buid,tid])



///.......fetch territories ..........................................................................

useEffect(()=>{

  if(!eid || !buid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/territories`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const terri=Array.isArray(response.data)? response.data:[response.data] ||[];
    setTerritories(terri)
    
    

    const tMap={}

     terri.forEach(item=>{
      if(item.tid){
        tMap[item.tid]=item.name;
      }
     })

     setTerritoryMap(tMap)
  })
  .catch((err)=>{
    toast.error("error in territories get")
    console.log("error in territories get",err?.response?.data)
  })
},[eid,buid])


///  fetch contacts...................................................................................


useEffect(()=>{

  if(!eid || !buid) return;
  const fecthContact= async()=>{
    
    try {
      
     const response= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/customer_contact`,{
      headers:{
        Authorization:`Bearer ${token}`
      }
     })
    //  alert("contact details get")
     console.log("contacts",response.data)

     const contactFetch=response.data || []

     const cMap={};

     contactFetch.forEach(item=>{
      if(item.custId){
        cMap[item.custId]=`${item.first_name} ${item.last_name}`;
      }
     })
     setContactMap(cMap);

    } catch (error) {

      toast.error('error in contact fetch')
      console.log("error in contact fetch",error?.response?.data)
      
    }


  }

  fecthContact();
},[eid,buid])





/// edit the lead....................................................................................



/// onchange of follow up ...........................................................................

const followupOnchange=(e)=>{
  const{name,value}=e.target;
  setFollowUp(prev=> ({...prev,[name]:
    name==="nextFollowUp" ? `${value}T00:00:00` : value
  }));
  console.log("new follow up",value)

}





///....add new follow up...............................................................

const addNewFollowUp= async()=>{
  
  try {
    
  const response=await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}/follow_up`,followUp,{
    headers:{
      Authorization:`Bearer ${token}`
    }
    
  })
  toast.success("new follow up added")

  // ✅ CLEAR INPUT
    setFollowUp({
      nextFollowUp: "",
      note: "",
      // _refresh: Date.now() // 🔥 forces re-render
    });

    // 🔥 REFETCH FOLLOW UPS (IMPORTANT)
    const res = await axios.get(
      `${serverUrl}/bussinessunits/${buid}/leads/${lid}/follow_up`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setAllFollowUps(res.data); // ✅ updates table immediately
  } catch (error) {
    console.log("error in new task follow up")
    toast.error("error in nre task follow up")
  }
}


const formatDMY = (dateTime) => {
  if (!dateTime) return "";
  const [date] = dateTime.split("T"); // YYYY-MM-DD
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};



/// GET FOLLOW UPS.........................................................

useEffect(()=>{

  if(!eid || !buid || !lid) return;

 axios.get(`${serverUrl}/bussinessunits/${buid}/leads/${lid}/follow_up`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    setAllFollowUps(response.data)
    
   


  })
  .catch((err)=>{
    toast.error("error in full follow up get")
    console.log("error in full follow up get",err?.response?.data)
  })

},[eid,buid,lid])

/// onchange for bussiness......................................................

const editInput=(e)=>{
  const{name,value}=e.target;
    setSelectLead(prev => ({
    ...prev,
    [name]: value
  }));

}


/// update lead............................................................

const updateLead= async(e)=>{

  e.preventDefault();

  try {

    const response=await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}`,selectLead,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })

    toast.success("lead updated successfully")
    
  } catch (error) {

    toast.error(error?.response?.data ? `error in updating lead: ${JSON.stringify(error.response.data)}` : "error in updating lead")
    console.log("error in lead update...")
    
  }

}



/// convert object to array...................................................

const serviceGroups = Object.entries(groupMap);
const serviceTypes = Object.entries(typeMap);
const serviceItems = Object.entries(itemMap);

const productGroups=Object.entries(pgroupMap)
const productTypes=Object.entries(ptypeMap)
const productSku=Object.entries(pskuMap)

const territoryItems=Object.entries(territoryMap)
const contactItems=Object.entries(contactMap)
const employeeItems=Object.entries(employeeMap)



  return (




    <div >

        <LeadDashNav/>

 <label className='lead-review-enterprise-label'>Enterprise :</label>
    <input
      type="text"
      value={enterpriseMap[selectLead.eid || ""]}
      readOnly
      className='lead-review-enterprise-input'
    />


  {/* Business Unit (read-only) */}

    <label className='lead-review-bussiness-label'>Business Unit :</label>
    <input
      type="text"
      value={bussinessMap[selectLead.buid || ""]}
      readOnly
      className='lead-review-bussiness-input'
    />



<div className='lead-edit-main-div'>
  
<form className='lead-edit-form'>

  <div className='lead-edit-form-div'>
   
    
   
  

  {/* Lead Source */}
     <button id='edit-lead' onClick={updateLead}> Edit </button> <br></br>
    <label>Lead Source</label>
    <input type='text' name='leadSource' value={selectLead.leadSource} className="lead-edit-input" onChange={editInput}></input>


  {/* Leads For */}

    <label>Leads For</label>
    
     
         {leadType && (
            <select  name='leadFor' className="lead-edit-input"  value={selectLead.leadFor || ""} onChange={editInput}>
         
                {
                    leadType.map((g)=>(
                        <option key={g.id} value={g.storeValue}>{g.codeValue}</option>
                    ))
                }
            </select>
        )}
     

{selectLead.leadFor === "S" && (
  <div className="service-row">

    <div className="service-col">
      <label className="lead-edit-label-select">Service Group</label>
      <select
        value={selectLead.serviceGroup || ""}
        className="lead-edit-input-select" onChange={editInput} name='serviceGroup'>
        <option value="">-- Select Group --</option>
        {serviceGroups.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
    </div>

    <div className="service-col">
      <label className="lead-edit-label-select">Service Type</label>
      <select
        value={selectLead.serviceType || ""}
        className="lead-edit-input-select" onChange={editInput} name='serviceType' >
        <option value="">-- Select Type --</option>
        {serviceTypes.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
    </div>

    <div className="service-col">
      <label className="lead-edit-label-select">Service Item</label>
      <select
        value={selectLead.serviceItem || ""}
        className="lead-edit-input-select" onChange={editInput} name='serviceItem'>
        <option value="">-- Select Item --</option>
        {serviceItems.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
    </div>

  </div>
)} 


{selectLead.leadFor === "P" && (
  <div className="service-row">

    <div className="service-col">
      <label className="lead-edit-label-select">Product Group</label>
      <select
        value={selectLead.productGroup || ""}
        className="lead-edit-input-select" 
        onChange={editInput} name='productGroup' >
        <option value="">-- Select Group --</option>
        {productGroups.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
    </div>

    <div className="service-col">
      <label className="lead-edit-label-select">Product Type</label>
      <select
        value={selectLead.productType || ""}
        className="lead-edit-input-select"
        onChange={editInput} name='productType' >
        <option value="">-- Select Type --</option>
        {productTypes.map(([id, name]) => (
          <option key={id} value={id}>{name}</option>
        ))}
      </select>
    </div>

    <div className="service-col sku-hover-wrapper">
      <label className="lead-edit-label-select">Product Sku</label>
      <select
        value={selectLead.productSku || ""}
        className="lead-edit-input-select"
        onChange={editInput} name='productSku'>
        <option value="">-- Select Item --</option>
        {productSku.map(([id, data]) => (
          <option key={id} value={id} >{data.name}</option>
        ))}
      </select>


      {selectLead.productSku && pskuMap[selectLead.productSku] && (
        <div className="sku-description-box">
          <strong>Description:</strong>{" "}
          {pskuMap[selectLead.productSku].description}
        </div>
)}
    </div>

  </div>
)} 

    {/* {
      leadType &&(
        <select>
         {
          leadType.map((lt)=>(
            <option>{lt.leadFor}</option>
          ))
         }
         
        </select>
      )
    } */}
   
  
    <label>Created Date</label>
    <input
      type="text"
      name="createdAt"
      value={selectLead.created_at || ""}
      // placeholder="Product / Service"
       className="lead-edit-input"  readOnly/>

    

    

    <label>Customer </label>
    <select value={selectLead.contactId} className="lead-edit-input" onChange={editInput} name='contactId'>
      {
        contactItems.map(([id,name])=>(
          <option key={id} value={id}>{name}</option>
        ))
      }

    </select>

    <label>Assigned Territory</label>
    <select value={selectLead.territoryId || ""} className="lead-edit-input" onChange={editInput} name='territoryId'>
      {
        territoryItems.map(([id,name])=>(
          <option key={id} value={id}>{name}</option>
        ))
      }
    </select>

    <label>Assigned Employee </label>
    <select className="lead-edit-input" value={selectLead.employeeId} onChange={editInput} name='employeeId'>
       {employees.map((emp) => (
       <option key={emp.empId || emp.id} value={emp.empId || emp.id}>
        {`${emp.firstName || ""} ${emp.middleName || ""} ${emp.lastName || ""}`.trim()}
    </option>
     ))}
    </select>

</div>

  {/* Submit */}

      {/* {
        role==='BUSINESS_ADMIN' &&(
        <select onChange={bussinessChange} className='bussiness-name-lead'>
        <option value="">Select Business Unit</option>
        {bussinesses.map((bu) => (
          <option key={bu.buid} value={bu.buid}>
            {bu.name}
          </option>
        ))}
      </select>
        )
      } */}

</form>
  


  <div className='followUpEdit-Div'>
   <button onClick={() => setShowFollowStatus(prev => !prev)} id='follow-up-edit'>
    {showFollowStatus ? "Close Follow Up" : "Follow Up"}
  </button>
    
     {
      showFollowStatus &&(
        <div className='followStatusDiv'>
         
            <div className='followStatusDiv1' onMouseOver={isDisabled}>
             <label className='heading-latest-followup'>Latest Follow Up</label>
             <label className='latest-followup-date-label'>Follow Up Date</label>
             <input className='latest-followup-date-input' value={
    selectLead.nextFollowUp
      ? formatDMY(selectLead.nextFollowUp)
      : ""
  }></input> 

             <label className='latest-followup-note-label'>Note</label>
             <textarea className='latest-followup-note-input' value={selectLead.note}></textarea>


            </div>
            <div className='followStatusDiv2'>

             <label className='heading-latest-followup'>Next Follow Up</label>
             <label className='latest-followup-date-label'>Follow Up Date</label>
             <input type='date' className='latest-followup-date' name='nextFollowUp' onChange={followupOnchange}></input> 

             <label className='latest-followup-note-label'>Note</label>
             <textarea className='latest-followup-note-input' name='note' onChange={followupOnchange}></textarea>
             <button id='add-next-followup' onClick={addNewFollowUp}>+Add</button>
             

            </div>

        </div>
      )
     }
    
    <button onClick={()=>setShowFollow(prev=>!prev)} id='fullFollowUp'>Show Past Follow Up</button>

    {
      showFollow && (

     <>

     <table className='followup-edit-table'>
      <tr>
        <th>No:</th>
        <th>Date</th>
        <th>Note</th>
      </tr>

      <tbody>
    {allFollowUps.map((all, index) => (
      <tr key={all.id || index}>
        <td>{index + 1}</td>
        <td>{formatDMY(all.nextFollowUp)}</td>
        <td>{all.note}</td>
      </tr>
    ))}
  </tbody>
     </table>
    
     </>
       )
    }


</div>


</div>




    </div>
  )
}

export default LeadReview