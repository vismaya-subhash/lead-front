import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from "react-toastify";
import './StateReview.css'
import Main from './Main'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";

const StateReview = () => {



 const[activeInp,setActiveInp]=useState([])

 const[enterprise,SetEnterprise]=useState({})  /// enterprise objectt
 const[eid,SetEid]=useState(null)  /// enterprise id......................
 const [ename,setEname]=useState("")


const[bussiness,setBussiness]=useState([])    // bu of select countryy
 const[buid,setBuid]=useState(null)  // bu id of the select country
 

 const [country,setCountry]=useState([])   // select countryyy
 const [cid,setCid]=useState(null)  // id of select country
 const[countryName,setCountryName]=useState('')


const[rid,setRid]=useState(null)  // region id of the select country
const[region,setRegion]=useState([])  // region of select countryy
  

  const [zid,setZid]=useState(null)  // slect zone id........
  const [zone,setZone]=useState([])

 
  const[state,setState]=useState([])  //  state
  const[selectedState,setSelectedState]=useState({})
  const[sid,setSid]=useState(null)  // id of select state
  
  



const[showBussiness,setShowBussiness]=useState(false)
const[showRegion,setShowRegion]=useState(false)
const[showCountry,setShowCountry]=useState(false)
const[showZone,setShowZone]=useState(false)
const[showState,setShowState]=useState(false)

const[showForm,setShowForm]=useState(false)


const navigate=useNavigate();

const token=sessionStorage.getItem("token")

// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

const serverUrl=sessionStorage.getItem("serverUrl")

const {containerRef,handleKeyDown}=useFormNavigation();
const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);

const decodedBuid= businessUnitId || null

useEffect(()=>{
  console.log("bussiness unit id state review url",decodedBuid)
},[decodedBuid])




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

     SetEnterprise(data);

     const enterprise = data[0];
     console.log("enterprise id",enterprise.eid)

     
        SetEid(enterprise?.eid);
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



// ...........isAtive fetching.............................


useEffect(()=>{

  axios.get(`${serverUrl}/master/code?name=isactive/values`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })

  .then((response)=>{
    const values=Array.isArray(response.data)? response.data:response.data.codeValues || [];
    setActiveInp(values)
    // alert("active got data")
  })
.catch((err)=>{
  console.log("error",err?.response?.data)
})

},[])




// .....bussiness unit fetch.........................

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
   const bvalues= Array.isArray(response.data)?response.data:[response.data]
   setBussiness(bvalues)
   setBuid(bvalues[0]?.buid)
   setShowRegion(true)
   console.log(" BUSSINESS UNIT ID IN STATE REVIEW",bvalues[0]?.buid)
   console.log(bvalues)
  })
  .catch((err)=>{
    toast.error("error in bussiness get......")
    console.log("error in bussiness get",err?.response?.data)
  })
},[eid])


// ........onChange fetch REgion under select bussiness............

// const selectBussiness =(e)=>{

//   const{name,value}=e.target;

//   const selectBussinessId=value
//   console.log("seelct bussinessId",selectBussinessId)
//   setBuid(selectBussinessId)
//   setShowRegion(true)


// }

// ..............regions fetch under select bussiness unit......................

useEffect(()=>{
  if(!eid || !buid) return;
  const fetchRegion = async()=>{
    try {
       const regionResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
       })
       toast.success("region fetched sucessfully")
       const regiondata=regionResponse.data
       setRegion(regiondata)
       console.log("region under bussiness unit select",regiondata)

    } catch (error) {
      console.log("error in region fetch",error?.response?.data)
      toast.error("error in region response")
    }
  }
  fetchRegion();
},[eid,buid])




// ........onChange fetch region Id under select bussiness............

const selectRegion =(e)=>{

  const{name,value}=e.target;

  const selectRegionId=value
  console.log("seelct regionId",selectRegionId)
  setRid(selectRegionId)
  setShowCountry(true)


}




// ..fetch country  under selected regions.............................


useEffect(()=>{


    if(!eid || !buid ||!rid) return;
  const fecthCountry = async()=>{

      try {
        
      const countryResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      toast.success("country fetch sucessfully")
      const countrydata=countryResponse.data
      setCountry(countrydata)
      console.log("country under region unit select",countrydata)


      } catch (error) {
        toast.error("error in country fetch...........")
        console.log("error in country fetch",error?.response?.data)
        
      }


  }
  fecthCountry();
},[eid,buid,rid])



//...............country onchnange  manage..........................

const selectCountry =(e)=>{
  const {name,value}=e.target
  const selectCountryId=value
  setCid(selectCountryId)
  console.log("select countryId",selectCountryId)
  
  setShowZone(true);
}




// .........fetch zone under select region............................................

useEffect(()=>{
  if(!eid || !buid || !rid || !cid) return;
  const fetchZone = async()=>{
    try {
       const zoneResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
       })
       toast.success("zone fetched sucessfully")
       const zonedata=zoneResponse.data
       setZone(zonedata)
       console.log("zone under region unit select",zonedata)

    } catch (error) {
      console.log("error in zone fetch",error?.response?.data)
      toast.error("error in zone response")
    }
  }
  fetchZone();
},[eid,buid,rid,cid])



//.......on change select  zone id...............................................

const selectZone=(e)=>{
const {name,value}=e.target;

const selectZoneId=value
setZid(selectZoneId)
setShowState(true)
console.log("select zoneId",selectZoneId)




}


//   fetch state under zone.................................................



useEffect(()=>{
  if(!eid || !buid || !rid || !cid || !zid) return;
  const fetchState = async()=>{
    try {
       const stateResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
       })
       toast.success("state fetched sucessfully")
       const statedata=stateResponse.data
       setState(statedata)
       console.log("state under region unit select",statedata)

    } catch (error) {
      console.log("error in state fetch",error?.response?.data)
      toast.error("error in state response")
    }
  }
  fetchState();
},[eid,buid,rid,cid,zid])

// .....handle state onchane to get selesct state id...................................

const selectState =(e)=>{
const{name,value}=e.target;
const selectStateId=value
setSid(selectStateId)
console.log("select state Id",selectStateId)

const seState=state.find(s=>s.sid===selectStateId)
setSelectedState(seState)
console.log("select state",seState)
setShowForm(true)

}


////............ handle state input... to update the value..............................................

const handleStateInput =(e)=>{
  const {name,value}=e.target;
  setSelectedState({...selectedState,[name]:value})
}


// update state.......................................................................................

const updateState =async(e)=>{

  e.preventDefault();
  try {
 
    
      const stateResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states/${sid}`,selectedState,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

        toast.success("state updated")

        navigate("/state")

  } catch (error) {
    toast.error("error in state updation")
    console.log("error in updating state",error?.response?.data)
  }
 




}
  return (

    <div>
         <Main/> 
      <label name="enterpriseId" className='enterprise-name-review'>Enterprise:{ename || ""} </label> <br></br> <br></br>

       {/* {
          bussiness &&(
            <select onChange={selectBussiness} className='bussiness-drop'>
              <option>----------Select Bussiness Unit---------</option>
              {
                bussiness.map((bu)=>(
                  <option value={bu.buid}>{bu.name}</option>
                ))
              }
            </select>
          )
         }   */}
          {bussiness.length>0 &&(
              <input className='bussiness-drop' value={bussiness[0]?.name} readOnly></input>
            )}
         <br></br>



        {
          region && showRegion &&(
            <select onChange={selectRegion} className='region-drop'>
              <option>---------Select Region-----</option>
              {
                region.map((re)=>(
                  <option value={re.rid} key={re.id}>{re.name}</option>
                ))
              }
            </select>
          )
        } <br></br>



        {
          country && showCountry &&(
            <select onChange={selectCountry} className='country-drop'>
               <option>---------Select Country-----</option>
              {
                country.map((c)=>(
                  <option value={c.cid} key={c.id}>{c.name}</option>
                ))
              }
            </select>
          )
        } <br></br>


        {
          zone && showZone &&(
            <select onChange={selectZone} className='zone-drop'>
               <option>---------Select Zone-----</option>
              {
                zone.map((z)=>(
                  <option value={z.zid} key={z.id}>{z.name}</option>
                ))
              }
            </select>
          )
        } <br></br>


      {
        state && showState &&(
         <select onChange={selectState} className='state-drop'>
          <option>----Select State----------</option>
          {
            state.map((s)=>(
              <option value={s.sid} key={s.id}>{s.name}</option>
            ))
          }
         </select>
        )
      }


        {
          showForm && (


            <form className='stateReviewForm' ref={containerRef} onKeyDown={handleKeyDown}>

            
              <label className='lable-name'>State</label>
              <input  name='name' className='value-name'  value={selectedState.name} onChange={handleStateInput}></input> <br></br> <br></br>

            

              <label className='lable-name'>Description</label>
              <input  name='description' className='value-name'   value={selectedState.description} onChange={handleStateInput}></input> <br></br> <br></br>

              <label className='lable-name'>Is Active</label> <br></br>
              {
                activeInp &&(
                  <select  name='active' className='value-name' value={String(selectedState.active)} onChange={handleStateInput}>
                    <option>---Select---</option>
                    {
                      activeInp.map((act)=>(
                        <option key={act.id} value={act.storeValue}>{act.codeValue}</option>
                      ))
                    }

                  </select> 
                  
                )
              }  <br></br> <br></br>


              <button id='updateState' onClick={updateState}>Update</button>

          </form>



          )
        }
    </div>
  )
}

export default StateReview