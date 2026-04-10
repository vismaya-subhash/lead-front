import React, { useState,useEffect } from 'react'
import axios from 'axios'
import { toast } from "react-toastify";
import { useNavigate } from 'react-router-dom'
import './CountryReview.css'
import Main from './Main'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";

const CountryReview = () => {

const navigate=useNavigate();

 const[activeInp,setActiveInp]=useState([])

 const[enterprise,SetEnterprise]=useState({})
 const[eid,SetEid]=useState(null)
   const[ename,setEname]=useState("")

 const[bussiness,setBussiness]=useState([])    // bu of select countryy
 const[buid,setBuid]=useState(null)  // bu id of the select country
 
  const[rid,setRid]=useState(null)  // region id of the select country
  const[region,setRegion]=useState([])  // region of select countryy
 
 const[countries,setCountries]=useState([])   //all countriess...
 const [selectCountry,setSelectCountry]=useState({})   // select countryyy
 const [cid,setCid]=useState(null)  // id of select country
 
  const[showBussiness,setShowBussiness]=useState(false)
  const[showRegion,setShowRegion]=useState(false)
  const[showCountry,setShowCountry]=useState(false)
  const[showForm,setShowForm]=useState(false)

  


const token=sessionStorage.getItem("token")


const enterprises=JSON.parse(localStorage.getItem("enterprisedata"))


const serverUrl=sessionStorage.getItem("serverUrl")

const{containerRef,handleKeyDown}=useFormNavigation();
const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
const decodedBuid= businessUnitId || null;


// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;




// ...........isAtive fetching.............................


useEffect(()=>{


  if(!eid) return;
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

},[eid])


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


// ....bussiness unit fetch...........................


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

         const value= Array.isArray(response.data)? response.data:[response.data];
         setBussiness(value)
         setBuid(value[0]?.buid)
         console.log("bussiness unit in country review",value[0]?.buid)
         console.log("bussines unit got")
         setShowRegion(true);
    })
    .catch((err)=>{
        toast.error("error in bussiness unit fetch")
        console.log("error in bussiness unit fetch",err?.response?.data)
    })
},[eid])

//  ............. onChnge in bussiness to select Bussiness id........

// const selectBussiness=(e)=>{
//   const {name,value}=e.target;
//   const selectBussinessId=value;
//   setBuid(selectBussinessId)
//   console.log("seelct bussinessId",selectBussinessId)
//   setShowRegion(true);
// }

// .....fetch region under select bussiness unit..........


useEffect(()=>{

    if(!eid || !buid ) return;
  const fecthRegion = async()=>{

      try {
        
      const regionResponse= await axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      toast.success("region fetch sucessfully")
      const regiondata=regionResponse.data
      setRegion(regiondata)


      } catch (error) {
        toast.error("error in reion fetch...........")
        console.log("error in region fetch",error?.response?.data)
        
      }


  }
  fecthRegion();
},[eid,buid])



// .....onChange to get selected regionId........................

const selectRegion =(e)=>{
  const{name,value}=e.target;

  const selectedRegionId=value
  setRid(selectedRegionId)
  console.log("selected region Id",selectedRegionId)
  setShowCountry(true);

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
      setCountries(countrydata)


      } catch (error) {
        toast.error("error in country fetch...........")
        console.log("error in country fetch",error?.response?.data)
        
      }


  }
  fecthCountry();
},[eid,buid,rid])





// ....alll.countries fetch............................................

useEffect(()=>{
    axios.get(`${serverUrl}/countries`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        const country=Array.isArray(response.data)? response.data:[response.data]
        setCountries(country)
        console.log("countries",country)
    })
    .catch((err)=>{
        toast.error("error in countries fetch")
        console.log("error in countries fetch",err?.response?.data)
    })
},[])




// ...........country id gett...........................

const countrySelect=(e)=>{
    const {name,value}=e.target;
    const selectCountryId=value
    setCid(selectCountryId)
    console.log("select country id",selectCountryId)
    setShowForm(true)
    const seCountry=countries.find(c=>c.cid===selectCountryId)
    console.log("Select country",seCountry)
    setSelectCountry(seCountry)

    
     
}


//..............country onchange.................................

const handleCountry =(e)=>{
    const {name,value}=e.target
    setSelectCountry({...selectCountry,[name]:value})

}

//.....update country.and adresss and link.......................................................

const updateCountry=async(e)=>{
    e.preventDefault();
    try {
        

        const countryResponse=await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}/countries/${cid}`,selectCountry,{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

        toast.success("country updated")
        navigate('/country')

    } catch (error) {
        toast.error("error in country updating")
        console.log("error in updating ",error?.response?.data)
    }


        }


  return (
    <div>
    <Main/>
      <label name="enterpriseId" className='enterprise-name-review'>Enterprise:{ename} </label> <br></br> <br></br>
  
      
      {/* {
        bussines && (
          <select onChange={selectBussiness} className='bussiness-drop-country'>
            <option>----Select Bussiness Unit------</option>
            {
              bussines.map((bu)=>(
                <option key={bu.id} value={bu.buid}>{bu.name}</option>
              ))
            }
          </select>
        )
      }  */}


      {
        bussiness.length>0 &&(
          <input className='bussiness-drop-country' value={bussiness[0]?.name} readOnly></input>
        )
      }
      <br></br>



      {
        region && showRegion &&(
          <select onChange={selectRegion} className='region-drop-country'>
            <option>---Select Region-----</option>
            {region.map((re)=>(
              <option key={re.id} value={re.rid}>{re.name}</option>
            ))}
          </select>
        )
      }
      
       { countries && showCountry &&(
         
         <select onChange={countrySelect} className='country-drop'>
       
            <option>---Select Country---</option>
            {
                countries.map((c)=>(
                    <option key={c.id} value={c.cid}>{c.name}</option>
                ))
            }
            </select>
        )
          
      }
    

    { showForm && selectCountry && (

         <form className='countryFormReview' ref={containerRef} onKeyDown={handleKeyDown}>

    
     <label className='lable-name'>Country</label>
    <input  name='name' className='value-name' value={selectCountry.name || ""} onChange={handleCountry}></input> <br></br> <br></br>
   
    <label className='lable-name'>Description</label>
    <input  name='description' className='value-name' value={selectCountry.description || ""} onChange={handleCountry}></input> <br></br> <br></br>

    <label className='lable-name'>Is Active</label> <br></br>
    {
      activeInp &&(
        <select  name='active' className='value-name' value={selectCountry.active} onChange={handleCountry}>
           <option>---Select---</option>
           {
            activeInp.map((act)=>(
              <option key={act.id} value={act.storeValue}>{act.codeValue}</option>
            ))
           }

        </select> 
        
      )
    }  <br></br> <br></br>

    <button id='updateCountry' onClick={updateCountry}>Update</button>



   </form>



    )}
     
    </div>
  )
}

export default CountryReview