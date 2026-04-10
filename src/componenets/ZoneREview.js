import React, { use } from 'react'
import { useEffect,useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from "react-toastify";
import { jsx } from 'react/jsx-runtime'
import "./ZoneReview.css"
import Main from './Main'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";
const ZoneREview = () => {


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
  


  
  const[selectedZone,setSelectedZone]=useState({})  // zone of select country...
  const [zid,setZid]=useState(null)  // slect zone id........
  const [zone,setZone]=useState([])

 
  const[state,setState]=useState([])  // select state
  const[sid,setSid]=useState(null)  // id of select state
  
  const[districts,setDistricts]=useState([]) // all district
  const[selectdistrict,setSelectDistrict]=useState({}) // select distrcict
  const[did,setDid]=useState(null)  // id of select district
  




  const[showBussiness,setShowBussiness]=useState(false)
  const[showRegion,setShowRegion]=useState(false)
  const[showCountry,setShowCountry]=useState(false)
const[showZone,setShowZone]=useState(false)

const[showForm,setShowForm]=useState(false)


// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;


const navigate=useNavigate();

const token=sessionStorage.getItem("token")
const serverUrl=sessionStorage.getItem("serverUrl")

const{containerRef,handleKeyDown}=useFormNavigation();
const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid= businessUnitId || null;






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

   console.log("bussiness unit id in zone review",bvalues[0]?.buid)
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




// ........onChange fetch Id under select bussiness............

const selectRegion =(e)=>{

  const{name,value}=e.target;

  const selectRegionId=value
  console.log("select regionId",selectRegionId)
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





// // ...................Zone get..............

// useEffect(()=>{
//   axios.get(`http://localhost:8080/zones`,{
//     headers:{
//       Authorization: `Bearer ${token}`
//     }
//   })
//   .then((response)=>{
//     setZones(Array.isArray(response.data)? response.data:[response.data])

//   })
//   .catch((err)=>{
//     alert("error in zone fetch")
//     console.log("errror in zone fetch",err?.response?.data)
//   })
// },[])




//.......on change select  zone id...............................................

const selectZone=(e)=>{
const {name,value}=e.target;

const selectZoneId=value
console.log("select zoneId",selectZoneId)
const selectZone=zone.find(z=>z.zid===selectZoneId)
setSelectedZone(selectZone) // conatin select zone object
setZid(selectZoneId)
setShowForm(true)
console.log("select zone",selectZone)



}


// .....handle zone input...................................

const handleZone =(e)=>{
    const {name,value}=e.target;
      
   setSelectedZone({...selectedZone,[name]:value})

 

}



// update zone...................................................................................

const updateZone =async(e)=>{

  e.preventDefault();
  try {
 
    
      const zoneResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}/zones/${zid}`,selectedZone,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

        toast.success("zone updated")

        navigate("/zone")

  } catch (error) {
    toast.error("error in updation")
    console.log("error in updating",error?.response?.data)
  }
 




}
  return (
    <div >
    <Main/>
       <label name="enterpriseId" className='enterprise-name-review'>Enterprise:{ename || ""} </label> <br></br> <br></br>

    
            
         {/* {
          bussiness &&(
            <select onChange={selectBussiness} className='bussiness-drop-country'>
              <option>----------Select Bussiness Unit---------</option>
              {
                bussiness.map((bu)=>(
                  <option value={bu.buid}>{bu.name}</option>
                ))
              }
            </select>
          )
         } */}

          {bussiness.length>0 &&(
            <input className='bussiness-drop-country' value={bussiness[0]?.name} readOnly></input>
          )}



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
        }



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
        }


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
        }




        {
          showForm && (


            <form className='zoneReviewForm' ref={containerRef} onKeyDown={handleKeyDown}>

            
              <label className='lable-name'>Zone</label>
              <input  name='name' className='value-name' value={selectedZone.name || ""} onChange={handleZone}></input> <br></br>

            

              <label className='lable-name'>Description</label>
              <input  name='description' className='value-name'  value={selectedZone.description || ""} onChange={handleZone}></input> <br></br>

              <label className='lable-name'>Is Active</label> <br></br>
              {
                activeInp &&(
                  <select  name='active' className='value-name' value={String(selectedZone.active)} onChange={handleZone}>
                    <option>---Select---</option>
                    {
                      activeInp.map((act)=>(
                        <option key={act.id} value={act.storeValue}>{act.codeValue}</option>
                      ))
                    }

                  </select> 
                  
                )
              }  <br></br> <br></br>


              <button id='updateZone' onClick={updateZone}>Update</button>

          </form>



          )
        }


    </div>
  )
}

export default ZoneREview