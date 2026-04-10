import React from 'react'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from "react-toastify";
import Main from './Main'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";

const DistrictReview = () => {



 const[activeInp,setActiveInp]=useState([])

 const[enterprise,SetEnterprise]=useState({})  /// enterprise objectt
 const[eid,SetEid]=useState(null)  /// enterprise id......................
const[ename,setEname]=useState("")
 
 const [country,setCountry]=useState([])   // select countryyy
 const [cid,setCid]=useState(null)  // id of select country
 const[countryName,setCountryName]=useState('')

 
 const[bussiness,setBussiness]=useState([])    // bu of select countryy
 const[buid,setBuid]=useState(null)  // bu id of the select country
 

 
  const[rid,setRid]=useState(null)  // region id of the select country
  const[region,setRegion]=useState([])  // region of select countryy
  


  
  const[zone,setZone]=useState([])  // zone of select country...
  const [zid,setZid]=useState(null)  // slect zone id........

 
  const[state,setState]=useState([])  // select state
  const[sid,setSid]=useState(null)  // id of select state
  
  
  const[district,setDistrict]=useState([]) // select distrcict
  const[did,setDid]=useState(null)  // id of select district
  const[districts,setDistricts]=useState([]) // all district
  const[sdistrict,setSdistrict]=useState({})



  const[showBussiness,setShowBussiness]=useState(false)
  const[showRegion,setShowRegion]=useState(false)
  const[showCountry,setShowCountry]=useState(false)
const[showZone,setShowZone]=useState(false)
const[showState,setShowState]=useState(false)
const[showDistrict,setShowDistrict]=useState(false)
const[showForm,setShowForm]=useState(false)

const navigate=useNavigate();

const token=sessionStorage.getItem("token")

const serverUrl=sessionStorage.getItem("serverUrl")

const {containerRef,handleKeyDown}=useFormNavigation();


const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid= businessUnitId || null

useEffect(() => {
  console.log("bussiness unit id in DISTRICT REVIEW url", decodedBuid);
}, [decodedBuid]);

//      const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

// const enterprises=JSON.parse(localStorage.getItem("enterprisedata"))


// ...enterprise get..........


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




// ...........isActive fetching.............................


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
   console.log("bussiness unit id in DISTRICT REVIEW ",bvalues[0]?.buid)
   console.log(bvalues)
  })
  .catch((err)=>{
    toast.error("error in bussiness get......")
    console.log("error in bussiness get",err?.response?.data)
  })
},[eid])


//   onChange  get REgion based on select bussines unit..................................

const selectBussiness=(e)=>{
  const {name,value}=e.target
  const selectBussinessId=value
  console.log("select bussinessId",selectBussinessId)
  setBuid(selectBussinessId)
  setShowRegion(true)

}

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


//  onChange to get select regionId..................

const selectRegion=(e)=>{
  const{name,value}=e.target;
  const selectRegionId=value
  setRid(selectRegionId)
  console.log("select regionId",selectRegionId)
  setShowCountry(true)
}



// .........get countries under select regions.......................

useEffect(()=>{

  if(!eid || !buid || !rid) return;
  const fetchCountry =async()=>{

     try {
        const countryResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries`,{
          headers:{
            Authorization:`Bearer ${token}`
          }
        })
        toast.success("Country fetched successfully")
        const countrydata=countryResponse.data;
        setCountry(countrydata)
        console.log("country under region",countrydata)
     } catch (error) {
      
     }
  
  }
  fetchCountry();
},[eid,buid,rid])


// ...........onChange get to get select country Id.........
const selectCountry=(e)=>{
  const{name,value}=e.target;
  
  const selectCountryId=value;
  setCid(selectCountryId)
  console.log("select countryId",selectCountryId)
  setShowZone(true);


}

//   fetch zone under the country...................................

useEffect(()=>{

  if(!eid || !buid || !rid || !cid) return;
  const fetchZone =async()=>{

      try {
        
          const zoneResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones`,{
            headers:{
              Authorization:`Bearer ${token}`
            }
          })
          toast.success("zone fetch sucessfully")
          const zonedata=zoneResponse.data;
          setZone(zonedata);
          console.log("zone under select country",zonedata)

      } catch (error) {
        toast.error("error in zone fetchingg")
        console.log("error in zone fetcing",error?.response?.data)
      }

  }
  fetchZone();
},[eid,buid,cid,rid])


// ..............onChange to fet select zone...........
const selectZone =(e)=>{
const {name,value}=e.target;
const selectZoneId=value
setZid(selectZoneId)
console.log("select zone Id",selectZoneId)
setShowState(true)
}

//.............get state under select zone....................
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
        
      } catch (error) {
        toast.error("error in state fetch")
        console.log("error in state fecth",error?.response?.data)
        
      }

  }

  fetchState();

},[eid,buid,rid,cid,zid])

// .......onChange to get select stateId..............................

const selectState =(e)=>{

  const{name,value}=e.target;

  const selectStateId=value;
  setSid(selectStateId);
  console.log("selected stateId",selectStateId)
  setShowDistrict(true);

}


// ...........fetch didtrict under select state...............

useEffect(()=>{

    if(!eid || !buid || !rid || !cid || !zid || !sid) return;
  const fecthDistrict = async()=>{

      try {
        
      const districtResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states/${sid}/districts`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      toast.success("district detch sucessfully")
      const districtdata=districtResponse.data
      setDistrict(districtdata)


      } catch (error) {
        toast.error("error in district fetch...........")
        console.log("error in district fetch",error?.response?.data)
        
      }


  }
  fecthDistrict();
},[eid,buid,rid,zid,cid,sid])

// ..fetch all distrcits...............................................

useEffect(()=>{
  axios.get(`${serverUrl}/districts`,{
    headers:{
      Authorization:`Bearer ${token}`
    }
  })
   .then((response)=>{
    setDistricts(Array.isArray(response.data)?response.data:[response.data])
  })
  .catch((err)=>{
    toast.error("error in all districts get......")
    console.log("error in all districts get..",err?.response?.data)
  })
},[])

// ..onChange select distrcit.......

const selectDistrict =(e)=>{
  const{name,value}= e.target;
  const selectDistrictId=value
  setDid(selectDistrictId)
  setShowForm(true);
  console.log("select district id",selectDistrictId)

  const seDistrict=districts.find(d=>d.did===selectDistrictId)
  setSdistrict(seDistrict);

}


////.............onChnage handle didtrict updat input...............

const handleDistrict =(e)=>{
const {name,value}=e.target;
setSdistrict({...sdistrict,[name]:value})
}



/// update district.........................

const updateDistrict = async(e)=>{
  e.preventDefault();

      try {
        
         const dResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}/states/${sid}/districts/${did}`,sdistrict,{
          headers:{
            Authorization:`Bearer ${token}`
          }
         })
         toast.success("district updated sucessfully")

      } catch (error) {
        toast.error("error in district update...")
        console.log("error in ditsrict update..",error?.response?.data)
        
      }
      navigate("/district")

}
  return (
    <div>
    <Main/>
       <label className='enterprise-name-review'>Enterprise :{ename || ""}</label> <br></br> <r></r>

            {/* { bussiness && (
                <select onChange={selectBussiness} className='bussiness-drop'>
                    <option>-----Select Bussiness Unit</option>
                    {bussiness.map((bu)=>(
                        <option value={bu.buid} key={bu.id}>{bu.name}</option>
                    ))
                }
                </select>
            ) }   */}
            
         {bussiness.length>0 &&(
            <input className='bussiness-drop' value={bussiness[0]?.name} readOnly></input>
          )}


            <br></br>

    
        
        {
          region && showRegion &&(
            <select onChange={selectRegion} className='region-drop'>
              <option>----Select Region----</option>
              {
                region.map((re)=>(
                  
                  <option key={re.id} value={re.rid}>{re.name}</option>
                ))
              }
            </select>
          )
        } <br></br>

      
        {
          country && showCountry &&(
            <select onChange={selectCountry} className='country-drop'>
              <option>-----Select Country</option>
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
          <option>-----Select Zone--------</option>
          {
            zone.map((z=>(
              <option value={z.zid} key={z.id}>{z.name}</option>
            )))
          }
        </select>
      )
    } <br></br>

    {
      state && showState &&(
        <select onChange={selectState} className='state-drop'>
          <option>-----Select State-------</option>
          {
            state.map((s)=>(
              <option key={s.id} value={s.sid}>{s.name}</option>
            ))
          }
        </select>
      )
    } <br></br>

 
  {
    district && showDistrict &&(
      <select onChange={selectDistrict} className='district-drop'>

        <option>----Select District-------</option>
        {
          district.map((d)=>(
            <option value={d.did}>{d.name}</option>
          ))
        }

      </select>
    )
  }  <br></br>



  {
    showForm &&(

       <form className='stateReviewForm' ref={containerRef} onKeyDown={handleKeyDown}>
       
     

      {/* <label className='lable-name'>Select Bussiness Unit</label> <br></br>  */}

      
      {/* <label className='lable-name'>Bussiness Unit</label> <br></br>
      <input name='bussinessUnitId'  className='value-name' value={bussinessName || ''} onChange={(e) => setBussinessName(e.target.value)}></input><br></br> <br></br>

     */}
      <label className='lable-name'>District </label> <br></br>
      <input name='name'  className='value-name' value={sdistrict.name}  onChange={handleDistrict}></input><br></br> <br></br>

      <lable className='lable-name'>Description</lable> <br></br>
      <input name="description"  className='value-name' value={sdistrict.description}  onChange={handleDistrict}></input><br></br> <br></br>

      <label className='lable-name'>IsActive</label>
      {
         activeInp &&(
          
          <select name='active'  className='value-name' value={sdistrict.active}   onChange={handleDistrict}>
          <option>--Select--</option>
         {
          activeInp.map((d)=>(
            <option key={d.id} value={d.storeValue}>{d.codeValue}</option>
          ))
         }
          </select>
          
        )
        
      } <br></br> 
     
    
    {/* <button  id='saveRegion'>Save</button> */}
       <button id='updateZone' onClick={updateDistrict}>Update</button>

    



    </form>
    )
  }


    </div>
  )
}

export default DistrictReview