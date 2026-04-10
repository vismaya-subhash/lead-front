import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom';
import axios from 'axios';
import './Lead.css'
import Popup from 'reactjs-popup';
import LeadDashNav from './LeadDashNav'
import useFormNavigation from '../hooks/useFormNavigation';
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const Lead = () => {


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
const[serviceGroup,setServiceGroup]=useState([])
const[stid,setStid]=useState("")
const[serviceType,setServiceType]=useState([])
const[siid,setSiid]=useState("")
const[serviceItem,setServiceItem]=useState([])


const[leadCreated,setLeadCreated]=useState(false);

const navigate=useNavigate();


// const[serachByName,setSearchByName]=useState(false)
// const[searchByPhone,setSearchByPhone]=useState(false)
// const[setsearchByEmail,setSearchByEmail]=useState(false)

const[showDetails,setShowDetails]=useState(false)

// const[searchName,setSearchName]=useState("")
// const[searchEmail,setSearchEmail]=useState("")
// const[searchPhone,setSearchPhone]=useState("")
const popupRef = React.useRef(null);

const[contacts,setContacts]=useState([])
const[selectContact,setSelectContact]=useState({})
const[cid,setCid]=useState("")
const [contactName,setContactName]=useState("")

const [searchBy,setSearchBy] = useState("name"); // name | email | phone

const [searchValue, setSearchValue] = useState("");

// const[employees,setEmployees]=useState([])

const [buEmployees, setBuEmployees] = useState([]);
const [territoryEmployees, setTerritoryEmployees] = useState([]);

const[empid,setEmpid]=useState("")

const[territories,SetTerritories]=useState([])
const[tid,SetTid]=useState("")

const[leadStage,setLeadStage]=useState([])
const[leadStageCode,setLeadStageCode]=useState([])

const[searchContactResult,setSearchContactResults]=useState([])

const[dropDown,setDropDown]=useState(false);


const[terittorySearch,setTerittorySearch]=useState("")
const[filteredTerritory,setFilteredTerritory]=useState([])
const[showFilteredTerritory,setShowFilteredTerritory]=useState(false)


const[employeeSearch,setEmployeeSearch]=useState("")
const[showFilteredEmployee,setShowFilteredEmployee]=useState(false)

///............fetch enterprise.....................




// ......enterprise fetching.......................................................

  useEffect(()=>{
if(!serverUrl) return;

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
  },[serverUrl])





//...........bussiness unit fetch...........

// useEffect(()=>{
//   const buss=JSON.parse(localStorage.getItem("bussinessunit"));
//   console.log("bussiness unit",buss)
//   setBussinesses(buss)
// },[])



useEffect(()=>{
        
      if(!eid) return

      let url=""
      if(decodedBuid){
        if(!decodedBuid) return;
        url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
      }
      else{
        url=`${serverUrl}/enterprises/${eid}/bussinessunits`
      }

       axios.get(url,{
        headers:{
            Authorization :`Bearer ${token}`
        }
       })
       .then((response)=>{
           const bvalue=Array.isArray(response.data)? response.data:[response.data]
           setBussinesses(bvalue)
           setBuid(bvalue[0]?.buid)
           console.log("bussiness units",bvalue)
           console.log("bussiness unit in lead ",bvalue[0]?.buid)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
        })

},[eid])




//.....onChange bussinesss unit...........
// const bussinessHandle=(e)=>{
// const{name,value}=e.target;
// const selectBuId=value;
// console.log("selected bussiness unit",selectBuId);
// setBuid(selectBuId)
// setProductGroups([])
// setPgid("")
// }


// onchange bussienes unit for one bussiness unit...
// useEffect(() => {
//   if (bussinesses.length === 1) {
//     setBuid(bussinesses[0].buid);
//     console.log("seelcted bussiness unit",bussinesses[0]?.buid)
//   }
// }, [bussinesses]);
//......fetch contact...................................................................

useEffect(()=>{
  if(!eid || !buid) return
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/customer_contact`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const cnt=Array.isArray(response.data)?response.data : [response.data];
    console.log("conatcts",cnt)
    setContacts(cnt)

  })
  .catch((err)=>{
    toast.error("error in contcat fetch")
    console.log("error in contact fetch",err?.response?.data)
  })
},[eid,buid])


//.....lead fetch............................................................................


useEffect(()=>{
  if(!eid || !buid) return
  axios.get(`${serverUrl}/master/code?name=lead/values`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const leads=Array.isArray(response.data)? response.data : response.data.codeValues || [];
    setLead(leads)
    
    console.log("lead",leads)
    
  })
  .catch((err)=>{
    toast.error("error in lead for fetch")
    console.log("error in lead for fetch",err?.response?.data)
  })
},[eid,buid])


//......onChange lead source.........................................................

const onChangeleadSource=(e)=>{
const{name,value}=e.target;
const leadSource=value
console.log("lead source",leadSource)
setLeadSource(leadSource)
}




//.....onChange for lead................................................................
const leadChange=(e)=>{
  const{name,value}=e.target;
  const selectedLead=value;
  console.log("selected lead",selectedLead)
  setSelectLead(selectedLead)

}



//........fetch productGroup................................

useEffect(()=>{
  if(!eid || !buid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_group`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const pGroup=Array.isArray(response.data)? response.data :[response.data]
    setProductGroups(pGroup)
    console.log("product groups",pGroup)

  })
  .catch((err)=>{
    console.log("error in product Group fetch",err?.response?.data);
    toast.error("errro in product group fetch")
  })

},[eid,buid])


//.......onChange product group..........

const onChangeProductGroup=(e)=>{
  const{name,value}=e.target;
  const selePGroup=value;
  console.log("selected product group",selePGroup)
  setPgid(selePGroup)
}

//........fetch productType........................................................

useEffect(()=>{
  if(!eid || !buid || !pgid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_group/${pgid}/product_type`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const pTypes=Array.isArray(response.data)? response.data :[response.data]
    setProductTypes(pTypes)
    console.log("product types",pTypes)

  })
  .catch((err)=>{
    console.log("error in product type fetch",err?.response?.data);
    toast.error("errro in product type fetch")
  })

},[eid,buid,pgid])

//..........onCange product Type........

const onChangeProductType=(e)=>{
  const{name,value}=e.target;
  const selPType=value;
  console.log("selected product type",selPType)
  setPtid(selPType)
}




//........fetch productItem................................


useEffect(()=>{
  if(!eid || !buid || !pgid || !ptid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/product_group/${pgid}/product_type/${ptid}/product_sku`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const pSku=Array.isArray(response.data)? response.data :[response.data]
    setProductSku(pSku)
    console.log("product skus",pSku)

  })
  .catch((err)=>{
    console.log("error in product sku fetch",err?.response?.data);
    toast.error("errro in product sku fetch")
  })

},[eid,buid,pgid,ptid])

//.....onChange product sku....................

const onChangeProductSku=(e)=>{
const{name,value}=e.target;
const selPSku=value;
console.log("selected product sku",selPSku)
setPsid(selPSku)
}



//..................fetch service groups......................................

useEffect(()=>{
  if(!eid || !buid ) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/service_group`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const sGrp=Array.isArray(response.data)? response.data :[response.data]
    setServiceGroup(sGrp)
    console.log("service Groups",sGrp)

  })
  .catch((err)=>{
    console.log("error in service groupfetch",err?.response?.data);
    toast.error("errro in service group fetch")
  })

},[eid,buid])


///..........................Service group on Chage.................

const onChangeServiceGroup=(e)=>{
  const{name,value}=e.target;
  const selSGroup=value;
  console.log("selected service group",selSGroup)
  setSgid(selSGroup)
}

//........fetch service type.................................


useEffect(()=>{
  if(!eid || !buid ||!sgid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/service_group/${sgid}/service_type`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const sTyp=Array.isArray(response.data)? response.data :[response.data]
    setServiceType(sTyp)
    console.log("service Groups",sTyp)

  })
  .catch((err)=>{
    console.log("error in service type fetch",err?.response?.data);
    toast.error("errro in service type fetch")
  })

},[eid,buid,sgid])


//..............onChange service Type..............

const onChangeServiceType=(e)=>{

  const{name,value}=e.target;
  const selSType=value;
  console.log("selected service type",selSType)
  setStid(selSType)
}

//.......fetch service item................................

useEffect(()=>{
  if(!eid || !buid ||!sgid || !stid) return;
  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/service_group/${sgid}/service_type/${stid}/service_item`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const sItm=Array.isArray(response.data)? response.data :[response.data]
    setServiceItem(sItm)
    console.log("service Items",sItm)

  })
  .catch((err)=>{
    console.log("error in service item fetch",err?.response?.data);
    toast.error("errro in service item fetch")
  })

},[eid,buid,sgid,stid])


//.........service Item onChane............

const onChangeServiceItem=(e)=>{
const{name,value}=e.target;  
const selSitm=value;
console.log("selected service item",selSitm)
setSiid(selSitm)
}


/// filter contact by contact.............................




const handleSearchByChange = (value) => {
  setSearchBy(value);
  setSearchValue("");
  setSearchContactResults([]);
  setSelectContact(null);
  setShowDetails(false);
}

// const onChangeSearchSelect=(e)=>{
//   const{name,value}=e.target;
//   const selOption=value;
//   console.log("selected option",value)
//   setSearchByName(true)
// }

const onChangeSearch =(e)=>{

const value = e.target.value.toLowerCase().trim();
console.log("serach value",value)
setSearchValue(value);



    let results = [];
 if (searchBy === "name") {
  results = contacts.filter((c) =>
    `${c.first_name || ""} ${c.middle_name || ""} ${c.last_name || ""}`
      .toLowerCase()
      .includes(value)
  );
}
  else if(searchBy==="email"){
    results=contacts.filter((c)=>(c.email || "").toLowerCase().includes(value))    

  } else{
    results=contacts.filter(c=>(c.phone || "").toLowerCase().includes(value))
    
  }

  console.log("selected contact", results);
  setSearchContactResults(results);   

// ✅ SAFE cid usage
  if (results) {
   
    const selectContactId=results.custId
    //  console.log("selected contactId", selectContactId);
    // setCid(selectContactId);
  } else {
    setCid(null);
  }
}

//.............onChange in name search..........................

// const onChangeSearch=(e)=>{
//   const{name,value}=e.target;
//   const searchName=value;
//   console.log("search name",searchName)
//   setSearchName(searchName)
//   const selectContact=contacts.find(c=> `${c.first_name} ${c.last_name}`.toLowerCase() === searchName.toLowerCase())
//   console.log("select contactName",selectContact)
//   setSelectedContact(selectContact);

  
// }



//...........onClick Search contact.....................
const searchContact=()=>{
  if(selectContact){
    setShowDetails(true)
  }
  else{
    toast.error("contact not exist")
  }
}

//...........create lead....................................................

const createLead=async(e)=>{
  e.preventDefault();
  try {

    const data={
      
      "leadSource":leadSource,
      "leadFor":selectLead,
      "productGroup":pgid,
      "productType":ptid,
      "productSku":psid,
      "serviceGroup":sgid,
      "serviceType":stid,
      "serviceItem":siid,
      "employeeId":null,
      "territoryId":null,
      "contactId":cid,
      "eid":eid,
      "buid":buid
    }

    const leadResponse= await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads`,data,{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    toast.success("lead created sucessfully")
    console.log("lead created successfully")
    const leadId=leadResponse.data.lid;
    setLid(leadId)
    setLeadCreated(true);
    
  } catch (error) {
    console.log("error in lead creation")
    toast.error("error in lead creation")
  }

}


//................get employees.......................

useEffect(()=>{

  if(!eid || !buid) return;

   axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/employees`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const eItm=Array.isArray(response.data)? response.data :[response.data]
    setBuEmployees(eItm)
    console.log("employees",eItm)

  })
  .catch((err)=>{
    console.log("error in employee fetch",err?.response?.data);
    toast.error("errror in employee fetch")
  })

},[eid,buid])



//.....get terittories under buid..and eid....................

useEffect(()=>{
  
  if(!eid || !buid) return;

   axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/territories`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const tItm=Array.isArray(response.data)? response.data :[response.data]
    SetTerritories(tItm)
    console.log("territorires under bu",tItm)

  })
  .catch((err)=>{
    console.log("error in territory fetch",err?.response?.data);
    toast.error("errror in territory  fetch")
  })

},[eid,buid])

////filter data of  teriitoriess...................

  const results = territories.filter((t) =>{
    const fulname=`${t.name || ""}`
    return fulname.toLocaleLowerCase().includes(terittorySearch.toLowerCase());
  }
)  
  

/// filter territory.....................................


const handleTerritorySearch=(e)=>{
  const value = e.target.value.toLowerCase();
  console.log('input changing value',value)
  setTerittorySearch(value);

};



/// TERRITOTY SELECTT...................................

const handleSelectTerritory = (t) => {
  setTerittorySearch(t.name);   // show in input
  SetTid(t.tid);   
  console.log("seelcted teriitory",t.tid)             // IMPORTANT (used in API)
  setShowFilteredTerritory(false);
};


//..........onChange territoy..................................

// const onChangeTerritory=(e)=>{
//   const {name,value}=e.target;
//   const selTeri=value;
//   console.log("selected terittory ",selTeri);
//   SetTid(selTeri)

// }



/// assign territories to lead...................................................

const assignTerritory = async(e)=>{



e.preventDefault();
try {


  const territoryResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}/territories/${tid}`,
    {},
    {
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  toast.success("territory assigned to lead sucessfully")
  
} catch (error) {
  console.log("error in territory assign for lead")
  toast.error("error in territory assign in lead")
}

}


///  get employees under territory selected..................................................

useEffect(()=>{
  if(!eid || !buid || !tid) return;

   axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/territories/${tid}/employees`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const eItm=Array.isArray(response.data)? response.data :[response.data]
    setTerritoryEmployees(eItm)
    console.log("employees under territories",eItm)

  })
  .catch((err)=>{
    console.log("error in employeee fetch",err?.response?.data);
    toast.error("errror in employeee  fetch")
  })

},[eid,buid,tid])



/// filter employeee data............................................

const employeeResult=territoryEmployees.filter((te)=>{
  const filterEmployee=`${te.firstName || ""} ${te.middleName || ""} ${te.lastName || ""}`
  return filterEmployee.toLowerCase().includes(employeeSearch.toLocaleLowerCase())
})

//// on change of employee search....................................

const handleEmployeeSearch=(e)=>{

  const value=e.target.value.toLowerCase();
  console.log("input value for employee search",value)
  setEmployeeSearch(value)


}


//// handle select employee.............

const handleSelectEmployee=(t)=>{
  const fullName = `${t.firstName || ""} ${t.middleName || ""} ${t.lastName || ""}`;
  setEmployeeSearch(fullName)
  setEmpid(t.empId)
  console.log("seelcted employee",t.empId)             // IMPORTANT (used in API)
  setShowFilteredEmployee(false);

}

//........onChange Employeeeeeeee..........................

// const onChangeEmployee=(e)=>{

//   const{name,value}=e.target;
//   const selectEmployee=value;
//   console.log("selectemployee",selectEmployee);
//   setEmpid(value)

// }



//..............assign employee..........................

const assignEmployee=async(e)=>{

  if (!empid) {
    toast.warning("Please select an employee");
    return;
  }
  e.preventDefault();
  try {

    const data={
      "employeeId":empid
    }

    const employeeResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads/${lid}/territories/${tid}/employees/${empid}`,{},{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    toast.success("employee assign sucessfully to lead")
  } catch (error) {
    console.log("error in employee assign",error?.response?.data)
    toast.error("error in employee assign to lead")
  }

}



/// get lead stage.........................................

useEffect(()=>{
  if(!eid || !buid) return;

  axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/lead_stage_asc`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    setLeadStage(response.data)
    setLeadStageCode(response.data.statusCode)
    console.log("status code of lead stsge",response.data.statusCode)
    console.log("lead stage",response.data)
    if(response.data.length === 0){
    toast.warning("No Lead Stage Created");
  }
  })
  .catch((err)=>{
    toast.error("error in lead stage get")
    console.log("error in lead stage get",Error?.response?.data)
  })


},[eid,buid])




 return (

   

    <div className='lead-page' ref={containerRef} onKeyDown={handleKeyDown}>
      <LeadDashNav/>
  {/* <LeadDashNav/> */}

  <div className='leadForm'>
  <label className='enterprises-name'>{ename}</label>   <br></br>
  <label className='bussiness-label'>Bussiness Unit </label>
  {/* {
    bussinesses &&(
      <select className='buss-drop' onChange={bussinessHandle}>
        <option>----Choose Bussiness Unit----</option>
        {
          bussinesses.map((bu)=>(
            <option value={bu.buid} key={bu.id}>{bu.name}</option>
          ))
        }
      </select>
    )
  } <br></br> */}

        {bussinesses.length > 0 && (
          <input className='buss-drop' placeholder='bussiness' value={bussinesses[0]?.name || ""} readOnly/>
        )}
          

     {/* <select className="buss-drop" value={buid} onChange={bussinessHandle}>
        {bussinesses.length > 1 && (
          <option value="">----Choose Business Unit----</option>
        )}

        {bussinesses.map((bu) => (
          <option key={bu.id} value={bu.buid}>
            {bu.name}
          </option>
         ))}
    </select> */}



  {/* {bussinesses.length > 1 ? (
    <select className='buss-drop' onChange={bussinessHandle}>
      <option>----Choose Bussiness Unit----</option>
      {bussinesses.map((bu) => (
        <option value={bu.buid} key={bu.id}>
          {bu.name}
        </option>
      ))}
    </select>
  ) : (
    bussinesses.length === 1 && (
      <label className="buss-drop" style={{marginTop:"20px",textAlign:"left" ,paddingTop:"10px",paddingLeft:"10px"}}>{bussinesses[0].name}</label>
    )
  )} */}
<br></br>

  <label className='leadsoure-label'>Lead Source</label>
  <input name='leadSource' onChange={onChangeleadSource} className='leadsource-input'></input> <br></br>

<div className="lead-for-row">
 
  <label className='leadfor-label'>Lead For</label>
  {
    lead &&(
      <select onChange={leadChange} name='leadFor' className='leadfor-input'>
        <option>----Select Lead For----</option>
        {
          lead.map((l)=>(
            <option value={l.storeValue} key={l.id}>{l.codeValue}</option>
          ))
        }
      </select>
    )
  } 
      
      {
        selectLead=='P' &&(
          <div className='product-form'>
            <div className='form-row'>
            <label className='group-label'>Product Group</label> <br></br>
            {
              <select onChange={onChangeProductGroup} name='productGroup' className='group-input'>
                <option>- Select Group-</option>
                {
                  productGroups.map((pg)=>(
                    <option value={pg.pid} key={pg.id}>{pg.product}</option>
                  ))
                }
              </select>
            } 
 
           </div>
           <div className='row-form'>
            <label className='type-label'>Product Type</label> <br></br>
            {
              <select onChange={onChangeProductType} name='productType' className='type-input'>
                <option>- Select Type-</option>
                {
                  productTypes.map((pt)=>(
                    <option value={pt.pid} key={pt.id}>{pt.product}</option>
                  ))
                }
              </select>
            } </div>

           
             <div className="form-row">
            <label className='sku-label'>Product Sku</label><br></br>
            {
              <select onChange={onChangeProductSku} name='productType' className='sku-input'>
                <option>--- Select Sku----</option>
                {
                  productSku.map((ps)=>(
                    <option value={ps.pid} key={ps.id}>{ps.product}</option>
                  ))
                }
              </select>
            }
            </div>
          </div>
        )

        
          }
    {/* service selected....................................... */}
      {
        selectLead=='S' &&(
          <div className='product-form'>
            <div className="form-row">
         <label className='group-label'>Service Group</label> <br></br>
          {
            <select onChange={onChangeServiceGroup} name='serviceGroup' className='group-input'>
              <option>-Service Group-</option>
              {
                serviceGroup.map((sg)=>(
                  <option key={sg.id} value={sg.sid}>{sg.service}</option>
                ))
              }
            </select>
          } 
          </div>

           <div className='form-row'>

             <label className='type-label'>Service Type</label> <br></br>
          {
            <select onChange={onChangeServiceType} name='serviceType' className='type-input'>
              <option>-Service Type-</option>
              {
                serviceType.map((st)=>(
                  <option key={st.id} value={st.sid}>{st.service}</option>
                ))
              }
            </select>
          } 
          </div>

           <div className='form-row'>
          
             <label className='sku-label'> Service Item</label> <br></br>
          {
            <select onChange={onChangeServiceItem} name='serviceItem' className='sku-input' >
              <option>-Service Item-</option>
              {
                serviceItem.map((si)=>(
                  <option key={si.id} value={si.sid}>{si.service}</option>
                ))
              }
            </select>
          }
          </div>
          </div>
        )
      }

      </div>
<br></br>

{
  (psid || siid) &&(
    <div>
<Popup
  trigger={<button type="button" id='search'>Search Contact</button>}
 
  closeOnDocumentClick={false}
  className="search-popup"
>
  {(close) => (
    <div >
      {/* Close button */}
      <button
        style={{
          float: "right",
          fontSize: "12px",
          border: "none",
          background: "transparent",
          cursor: "pointer",
        }}
        onClick={close}
        id='close'
      >
        ❌
        
      </button>

      {/* Search Options */}
      <div style={{ marginTop: "20px" }}>
        <div>
          <label>
            <input
              type="radio"
              name="searchBy"
              value="name"
              checked={searchBy === "name"}
              onChange={(e) => handleSearchByChange(e.target.value)}
              className='search-input'
            />{" "}
            Search by Name
          </label>

          <label style={{ marginLeft: "20px" }}>
            <input
              type="radio"
              name="searchBy"
              value="email"
              checked={searchBy === "email"}
              onChange={(e) => handleSearchByChange(e.target.value)}
            />{" "}
            Search by Email
          </label>

          <label style={{ marginLeft: "20px" }}>
            <input
              type="radio"
              name="searchBy"
              value="phone"
              checked={searchBy === "phone"}
              onChange={(e) => handleSearchByChange(e.target.value)}
            />{" "}
            Search by Phone
          </label>
        </div>

        {/* Search Input */}
        <div style={{ marginTop: "10px" }}>
          <input
            placeholder="Search"
            value={searchValue}
            onChange={onChangeSearch}
            className='search-input'
            onBlur={() => setDropDown(false)}
          />
          <button type="button" onClick={searchContact} id='search-cnt'>
            Search
          </button>
        </div>


        {searchContactResult.length > 0 && (
          <div className="search-results">
            {searchContactResult.map((c) => (
              <div
                key={c.custId}
                   className="search-item"
                    onMouseDown={() => {
                  const fullName = `${c.first_name || ""} ${c.middle_name || ""} ${c.last_name || ""}`;

                    setSearchValue(fullName);          // ✅ ADD THIS
                    setSelectContact(c);
                    setCid(c.custId);
                    setShowDetails(true);

                    setSearchContactResults([]);       // ✅ hide dropdown
                }}
              >
                {c.first_name} {c.middle_name} {c.last_name} 
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )}
</Popup>
    </div>
  )
}

<br></br>

        {
          showDetails &&(
            <div className='contactDetails-div'>
          <label  className='cntName-label'>Name:</label>
          <input value={`${selectContact?.first_name || ""} ${selectContact?.middle_name || ""} ${selectContact?.last_name || ""} `} readOnly className='cntName-input'></input> <br></br>
          <label  className='cntEmail-label'>Email:</label>
          <input value={selectContact?.email || ""} readOnly className='cntEmail-input'></input> <br></br>
          <label  className='cntPhone-label'>phone:</label>
          <input value={selectContact?.phone || ""} readOnly className='cntPhone-input'></input> <br></br>
           <button type='button' onClick={createLead} id='createLead'>Create Lead</button>
            </div>
          )
        } <br></br>
    


        
        { leadCreated&& territories.length > 0 && ( 
           <div className='territorySelectDiv'>

          <input type='text' placeholder='search territory...'
         
          onChange={(e)=>{handleTerritorySearch(e) ; 
            if (e.target.value.trim() === "") {
              setShowFilteredTerritory(false);   // 👈 hide dropdown
            } else {
              setShowFilteredTerritory(true);    // 👈 show dropdown
            }}}

          value={terittorySearch}
          onBlur={()=>{setShowFilteredTerritory(false)}}
          //  onFocus={()=>{setShowFilteredTerritory(true)}}
          className='territorySelect'
          />
           <button type="button" onClick={assignTerritory} id='selectTerritory'>Assign Territory</button>
          
           </div>
      //     <div className='territorySelectDiv'>
      //     <select onChange={onChangeTerritory} className='territorySelect'>
      //       <option>-----Choose Territory-----</option>
      //       {
      //         territories.map((t)=>(
      //           <option value={t.tid} key={t.id}>{t.name}</option>
      //         ))
      //       }
      //     </select>

      //     <button type="button" onClick={assignTerritory} id='selectTerritory'>
      //   Assign Territory
      //  </button>
      //  </div>
       ) 
      } 

       {showFilteredTerritory && (
          <div className="Terrirory-name-dropdown">
            {results.map((t) => (
              <div
                key={t.id}
                className="dropdown-item"
                onMouseDown={() => handleSelectTerritory(t)}
              >
                {t.name}
              </div>
            ))}
          </div>
        )}

       
        {
          leadCreated&& territoryEmployees.length > 0 &&(   //leadCreated


        <div className='employeeSelectDiv'>

          <input type='text' placeholder='search employee...'
         
          onChange={(e)=>{handleEmployeeSearch(e) ; 
            if (e.target.value.trim() === "") {
              setShowFilteredEmployee(false);   // 👈 hide dropdown
            } else {
              setShowFilteredEmployee(true);    // 👈 show dropdown
            }}}

          value={employeeSearch}
          onBlur={()=>{setShowFilteredEmployee(false)}}
          //  onFocus={()=>{setShowFilteredTerritory(true)}}
          className='territorySelect'
          />
            <button onClick={assignEmployee} disabled={!empid} id='assignEmployee'>Assign Employee</button>
          
           </div>


           


          // <div className='employeeSelectDiv'>

          //   <select onChange={onChangeEmployee} className='employeeSelect'>
          //     <option>-----Select Employeeee------</option>
          //     {
          //       territoryEmployees.map((e)=>(
                  
          //         <option key={e.id} value={e.empId}>{`${e.firstName || "" } ${e.middleName || ""} ${e.lastName || ""}  `}</option>
          //       ))
          //     }
          //   </select>
          //   <button onClick={assignEmployee} disabled={!empid} id='assignEmployee'>Assign Employee</button>
          // </div> 
          ) 
       }


        {showFilteredEmployee && (
            <div className="Employee-name-dropdown">
              {employeeResult.map((t) => (
                <div
                  key={t.id}
                  className="dropdown-item"
                  onMouseDown={() => handleSelectEmployee(t)}
                >
                  {t.firstName} {t.middleName} {t.lastName}
                </div>
              ))}
            </div>
          )}
        

     
      {/* {
        showName &&(
          <div>
          <label style={{marginTop:"200px"}}>name</label>
          <input></input> 
          <label style={{marginTop:"200px"}}>Email</label>
          <input></input> 
          <label style={{marginTop:"200px"}}>phone</label>
          <input></input>
          </div>
        )
      } */}



</div>


    </div>
  )
}

export default Lead