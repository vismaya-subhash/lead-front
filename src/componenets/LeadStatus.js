import axios from 'axios';
import { toast } from "react-toastify";
import React from 'react'
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./LeadStatus.css"
import LeadDashNav from './LeadDashNav';
import { jwtDecode } from 'jwt-decode';
import { useSelector } from "react-redux";

const LeadStatus = () => {

 
const token=sessionStorage.getItem("token")
// const PORT=process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL=process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")
const role = localStorage.getItem("role");
console.log("role of logged in user ",role)
const userBuid = localStorage.getItem("buid");
console.log("buid of logged in user ",userBuid)

const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid = businessUnitId || null;



const[enterprise,setEnterprise]=useState([])
const[eid,setEid]=useState('')
const[ename,setEname]=useState("")

const[bussinesses,setBussinesses]=useState([])
const[bussiness,setBussiness]=useState({})
const[buid,setBuid]=useState("")

const[showStage,setShowStage]=useState(null)
const [leadStages,setLeadStages]=useState([])

const[showPopup,setShowPopup]=useState(false)

const[newStage,setNewStage]=useState({})

const[leadExist,setLeadExist]=useState(false)

const[showLock,setSShowLocked]=useState(false)

// const[editStages,setEditStages]=useState([])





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
      setEnterprise(response.data)
      setEname(response.data[0].name)
      setEid(response.data[0].eid)
      console.log("enterprise data",response.data)
      
    

  } catch (error) {
    // alert('alert in enterprise get')

    console.log("error in enterprise data get",error?.response?.data)   
  }
}
loadEnterprise();
  
},[])


/// get bussiness units.....................................

useEffect(()=>{
  if(!eid) return;
  
  let url=""
  if(decodedBuid){
    url=`${serverUrl}/enterprises/${eid}/bussinessunits/${decodedBuid}`
  }else{
    url=`${serverUrl}/enterprises/${eid}/bussinessunits`
  }

  axios.get(url,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  .then((response)=>{
    const data=Array.isArray(response.data)? response.data:[response.data]
    setBussinesses(data)
    setBuid(data[0]?.buid)
    setBussiness(data[0]?.name)
    console.log("bussiness unit in lead stage",data)
    console.log("bussiness unit in(lead status)",data[0]?.buid)
    setShowStage(true)


  })
  .catch((err)=>{
    toast.error("error in bussiness unit get")
    console.log("error in bussiness unit get",err?.response?.data)
  })
},[eid])



/// bussiness onChange.............................

// const bussinessChange=(e)=>{
// const{name,value}=e.target;
// console.log("selected bussiness unit",value)
// setBuid(value);
// setShowStage(true)
// }


// onchange bussiness unit for one bussiness................................

// useEffect(()=>{
//   if(bussinesses.length===1){
//     setBuid(bussinesses[0].buid)
//     setShowStage(true)
//     console.log("selected bussiness unit id",bussinesses[0]?.buid)
//   }
// },[bussinesses])

/// get lead status of coreesponsing eid and buid..............................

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
   setLeadStages(sorted)
 
   } catch (error) {
    console.log("error in lead stage get",error?.response?.data)
    toast.error("error in lead stages get")
   }

 }



useEffect(() => {
  fetchLeadsStage();
}, [eid, buid]);

// pop up data for lead stage add....................................



//...add lead stage.........................................................


// stagess onChange....................................................

const stageInput=(e)=>{

  const{name,value}=e.target;
  console.log("new stage",value)

   setNewStage(prev => ({...prev,[name]: value}));
}

const addStage= async()=>{
  try {
    

   const response = await axios.post(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/lead_stage_add`,newStage,{
    headers:{
      Authorization:`Bearer ${token}`
    },
   })
      toast.success("new stages added")
      await fetchLeadsStage();

  } catch (error) {
    console.log("error in new stage added",error?.response?.data);
    toast.error("error in new stage added")
  }
}

/// DELETE STAGE..................................................

const deleteStage= async(stageId)=>{

  try {
    const response= await axios.delete(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/lead_stages/${stageId}`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
  toast.success("lead stage deleted")
  } catch (error) {
    console.log("error in lead stage delete",error?.response?.data)
    toast.error("error in lead stage delete")
  }
   fetchLeadsStage()

}


/// STAGE CHANGE......................................
// const stageChange = (id, e) => {
//   const { name, value } = e.target;

//   setEditStages(prev =>
//     prev.map(stage =>
//       stage.id === id
//         ? { ...stage, [name]: value }
//         : stage
//     )
//   );
// }

const stageChange = (id, e) => {
  const { name, value } = e.target;

  setLeadStages(prev =>
    prev.map(stage =>
      stage.id === id
        ? { ...stage, [name]: value }
        : stage
    )
  );
};
///  EDIT STAGE............................................................

// const editStage=async(stageId)=>{

//   try {

//     const response=await axios.put(`${BASE_URL}/enterprises/${eid}/bussinessunits/${buid}/lead_stage_edit/${stageId}`,editStages,{
//       headers:{
//         Authorization:`Bearer ${token}`
//       }
//     })
//     alert("lead stages edited");

//     fetchLeadsStage();
    
//   } catch (error) {

//     alert("error in lead stage edit")
//     console.log("error in lead stage edit",error?.response?.data)
    
//   }

// }

const editStage = async (stageId) => {
  const stageToUpdate = leadStages.find(s => s.id === stageId);

  try {
    await axios.put(
      `${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/lead_stage_edit/${stageId}`,
      stageToUpdate,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    toast.success("Lead stage updated");
    fetchLeadsStage();

  } catch (error) {
    console.log("error in lead stage edit", error?.response?.data);
    toast.error("error in lead stage edit");
  }
};


/// MOVE STAGE...............................................

const moveStage=async(stageId,direction,index)=>{

    setLeadStages(prev => {
    const updated = [...prev];

    const swapIndex =
      direction === "UP" ? index - 1 : index + 1;

    // // swap rows
    [updated[index], updated[swapIndex]] =
      [updated[swapIndex], updated[index]];

    // // also swap sequence numbers
    // const tempSeq = updated[index].statusSequence;
    // updated[index].statusSequence = updated[swapIndex].statusSequence;
    // updated[swapIndex].statusSequence = tempSeq;

    return updated;
  });

  try {

  const response= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/lead_stage_move/${stageId}`,
  { direction },{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })


    
  } catch (error) {
    console.log("error in stage move",error?.response?.data)
    fetchLeadsStage();
    toast.error("error in lead stage move")
  }

}


/// get lead statuss...............................................................


// get leads under enterprise and bussiness units.....................................................

useEffect(()=>{
  if(!eid || !buid) return;

  const checkLeads= async()=>{

    try {
      
   const response= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/leads`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
   })

  setLeadExist(response.data.length>0)
  console.log("leads under the selected enterprise and businessunits",response.data) 


    } catch (error) {
      
    }
  }
  checkLeads();
},[eid,buid])


  return (
    <div>
      <LeadDashNav/>
      <label className='enterprise-label-lead'>Enterprise:</label>
      <label className='enterprise-name-lead'>{ename}</label>

      <label className='bussiness-label-lead'>Bussiness Unit</label>
     
     
       {/* <select className='bussiness-name-lead' value={buid} onChange={bussinessChange}>
          {bussinesses.length> 1 && (
            
            <option value="">  -----Select Business Unit----</option>
            )}

          {bussinesses.map((bu) => (
               <option key={bu.buid} value={bu.buid}>{bu.name} </option>
           ))}

             </select> */}

             {bussinesses.length>0 &&(
              <input className='bussiness-name-lead' value={bussiness} readOnly></input>
             )}

     

    {
      showStage &&(
        <div>

   <table  className='lead_stage_table'>
      <thead>
        <tr>
          <th>Sequence</th>
          <th >Status</th>
          <th>Description</th>
          <th>Delete</th>
          <th>Edit</th>
          <th></th>
        </tr>
    </thead>

      <tbody>
        
        {leadStages.map((l,index) => (
          <tr key={l.id}>
            <td className='Description'>{l.statusSequence}</td>
            <td><input name='statusCode' value={l.statusCode || ""} onChange={(e) => stageChange(l.id, e)}></input></td>
            <td className='Description'><input  name='statusDescription' value={l.statusDescription || ""} onChange={(e) => stageChange(l.id, e)}></input></td>
            <td>
              <button type='button' 
              onClick={()=>{
                if(leadExist){
                  // alert("lead stage locked ,alredy created lead under this bussiness unit")
                  setSShowLocked(true);
                  return
                }
              deleteStage(l.id)}} id='lead-delete'>🗑️</button>
            </td>

            <td className='Description'>
              <button  type='button' onClick={()=>{
                if(leadExist){
                  // alert("lead stage locked ,alredy created lead under this bussiness unit")
                  setSShowLocked(true);
                  return
                }
                editStage(l.id)
              }} id='lead-edit'
                
                
                
                
                
                >✏️</button>
            </td>
            <td><button disabled={index===0} 
            onClick={()=>{
                  if (leadExist) {
                      // alert("Stages are locked because leads already exist for this business unit");
                      setSShowLocked(true);
                      return;
                    }
              
            moveStage(l.id,"UP",index)}} id='lead-up'>⬆️    </button> 
            
            <button disabled={index===leadStages.length-1} 
            
              onClick={()=>{
                  if (leadExist) {
                      // alert("Stages are locked because leads already exist for this business unit");
                      setSShowLocked(true);
                      return;
                    }
                moveStage(l.id,"DOWN",index)}}
                style={{marginLeft:"10px"}} id='lead-up'>  ⬇️ </button></td>
          </tr>
       
        ))}
      </tbody>
         <tr>
          <td colSpan={6}  > 
            <button
                onClick={() => {
                  if (leadExist) {
                    // alert("Stages are locked because leads already exist for this business unit");
                    setSShowLocked(true);
                    return;
                  }
                  setShowPopup(true);
                          }}
            style={{ marginLeft: "800px",marginRight:"20px", opacity: leadExist ? 0.5 : 1,cursor: leadExist ? "not-allowed" : "pointer"}}
            id="lead-add"> + Add</button> </td>
         
          </tr>
    </table>




{
  showPopup &&(
    <div className='addPopup'>
     <button onClick={()=>setShowPopup(false)} id='lead-close'>❌</button> <br></br>
     <label className='lead-add-label'>Add Stage</label> <br></br>
     <label className='lead-add-label' style={{marginTop:"80px"}}>Description</label>
     <input type='text' name='statusCode' onChange={stageInput} className='lead-add-input'></input> <br></br>

     {/* <label>Description</label> */}
     <input type='text' style={{marginTop:"80px"}} name='statusDescription' onChange={stageInput} className='lead-add-input'></input>
   
    <button onClick={addStage} id='lead-stage-add'>ADD</button>

    </div>
  )
}
          
          </div>
      )
    }
      
   {
    showLock &&(
      <div className="prompt-overlay-ls">
              <div className="prompt-box-ls">
                <p>Stages are locked because leads already exist for this bussiness unit</p>
                <button onClick={() => setSShowLocked(false)} style={{width:"120px",backgroundColor:"yellow",border:"none",height:"30px"}}>OK</button>
              </div>
            </div>
    )
   }


    </div>
  )
}

export default LeadStatus