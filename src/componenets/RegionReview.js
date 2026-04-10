import axios from 'axios'
import { toast } from "react-toastify";
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './RegionReview.css'
import Main from './Main'
import useFormNavigation from '../hooks/useFormNavigation'
import { useSelector } from "react-redux";


const RegionReview = () => {

    const token=sessionStorage.getItem("token")



    const[enterprise,SetEnterprise]=useState([])  /// enterprise objectt
    //  const[eid,setEid]=useState(null)  /// enterprise id......................

    const [bussiness,setBussiness]=useState([])
    const [bussinessselect,setBussinessselect]=useState({})
    const [bussinessName,setBussinessName]=useState('')


  const[ename,setEname]=useState("")

    const [eid,SetEid]=useState(null)
    const[buid,setBuid]=useState(null)

    const[regions,setRegions]=useState([])
    const[selectregion,setSelectRegion]=useState({})
    const[rid,setRid]=useState(null)
    
    const [isactive,setIsactive]=useState([])

    const navigate=useNavigate();
   

    const[showRegion,setShowRegion]=useState(false)
    const [showForm,setShowForm]=useState(false)

const serverUrl=sessionStorage.getItem("serverUrl")

const {containerRef,handleKeyDown}=useFormNavigation();
    const businessUnitId = useSelector((state) => state.businessUnit?.businessUnitId);
    const decodedBuid = businessUnitId || null;



// const PORT = process.env.REACT_APP_BACKEND_PORT;
// const BASE_URL = process.env.REACT_APP_BASE_URL;

    
// ........isActive fetch...............

useEffect(()=>{
    axios.get(`${serverUrl}/master/code?name=isactive/values`,{
        headers:{
            Authorization: `Bearer ${token}`
        }
    })
    .then((response)=>{
        setIsactive(Array.isArray(response.data)? response.data:response.data.codeValues)
    })
    .catch((err)=>{
        console.log("error in iscative fetching",err?.response?.data)
    })
},[])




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


//    .......bussiness unit id fetch.................................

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
            Authorization :`Bearer ${token}`
        }
       })
       .then((response)=>{
           const bvalue=Array.isArray(response.data)? response.data:[response.data]
           setBussiness(bvalue)
           setBuid(bvalue[0]?.buid)
           console.log("bussiness unit id in region review",bvalue[0]?.buid)
           setShowRegion(true)
        //    console.log(bvalue)
           
          
        })
        .catch((err)=>{
            toast.error("error in bussiness getting")
            console.log("error in bussines getting",err?.response?.data)
        })



},[eid])



    // .....region fetching for dropdown...............................................

    // useEffect(()=>{

    //     console.log(bussiness)
    //     const buid=bussiness.id
    //      console.log("bussinesssId",buid)


    //     axios.get(`http://localhost:8080/regions`,{
    //         headers:{
    //             Authorization:  `Bearer ${token}`
    //         }
    //     })
    //     .then((response)=>{
    //        const rvalue=Array.isArray(response.data)? response.data:[response.data]
    //        setRegions(rvalue)
    //     })
    //     .catch((err)=>{
    //         alert("error in reion getting")
    //         console.log("error in regions getting",err?.response?.data)
    //     })
    // },[eid])

//  hnadle region id...............................

// const handleRegionId =(e)=>{

// const {name,value}=e.target;
// const selectRegionId=Number(value)
// const sregion=region.find(re=>re.id===selectRegionId)
// setRid(selectRegionId)

// const bussinessId=sregion.bussinessUnitId

// console.log("bussiness Id of select region",bussinessId)
// setBuid(bussinessId)
// const bussinessSelected=bussiness.find(b=>b.id===bussinessId)
// setBussinessselect(bussinessSelected)
// setBussinessName(bussinessSelected?.name || '');
// console.log("bussiness of region",bussinessSelected)


// setSelectRegion(sregion)
// console.log(sregion)

// }


// onchange bu,which showss regions..............................
// const selectBussiness=(e)=>{
// const {name,value}=e.target
// const selectBuId=value
// setBuid(selectBuId)
// console.log("select bussinessId",selectBuId)
// setShowRegion(true)
// }

// ,,,,get regions by iddd.............
useEffect(()=>{

    if(!eid || !buid) return
    axios.get(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    .then((response)=>{
        setRegions(Array.isArray(response.data)? response.data:[response.data])
    })
    .catch((err)=>{
        toast.error("error in region fetch")
        console.log("error in region got",err?.response?.data)
    })
},[eid,buid])
    

// ............onChange select region...................
const selectedRegion =(e)=>{
const {name,value}=e.target
const selectedRegionId=value
const seRegion=regions.find(r=>r.rid===selectedRegionId)
setRid(selectedRegionId)
setSelectRegion(seRegion)
console.log("select region",seRegion)
setShowForm(true)

}


// .....handle REgion input...................................

const handleRegion =(e)=>{
    const {name,value}=e.target;
      
   setSelectRegion({...selectregion,[name]:value})

 

}

// .............



// ............update REgion.............................

const  updateRegion = async(e) => {
  e.preventDefault();
            try {

               

                const regionResponse= await axios.put(`${serverUrl}/enterprises/${eid}/bussinessunits/${buid}/regions/${rid}`,selectregion,{
                    headers:{
                        Authorization: `Bearer ${token}`
                    }
                })
                toast.success("region data updated successfully")


            } catch (error) {
                console.log((error)=>{
                    toast.error("error in region update")
                    console.log("error in updating",error?.response?.data)
                })
            }

            navigate("/region")

}
  return (





    <div>

        <Main/>

     <label className='enterprise-name-review'>Enterprise:{enterprise[0]?.name || ""}</label> <br></br> <r></r>
       {/* {
        bussiness &&(
            <select onChange={selectBussiness} className='bussiness-drops-region'>
                <option>------Select Bussiness Unit-----------</option>
                {
                    bussiness.map((bu)=>(
                        <option value={bu.buid}>{bu.name}</option>
                    ))
                }
            </select>

        )
       } */}


       {
        bussiness.length>0 &&(
            <input className='bussiness-drops-region' value={bussiness[0]?.name} readOnly></input>
        )
       }
        {
            showRegion && regions &&(
               
                  <select onChange={selectedRegion} className='region-drop'>
                    <option>-----Select Region---</option>
                    {
                        regions.map((re)=>(
                            <option value={re.rid} key={re.id}>{re.name}</option>
                        ))
                    }
                  </select>
                
            )
        }       



      {
        showForm && selectregion && (


       <form className='regionFormReview' ref={containerRef} onKeyDown={handleKeyDown}>
       
     

      {/* <label className='lable-name'>Select Bussiness Unit</label> <br></br>  */}

      
      {/* <label className='lable-name'>Bussiness Unit</label> <br></br>
      <input name='bussinessUnitId'  className='value-name' value={bussinessName || ''} onChange={(e) => setBussinessName(e.target.value)}></input><br></br> <br></br>

     */}
      <label className='lable-name'>Region </label> <br></br>
      <input name='name'  className='value-name' value={selectregion.name || ''} onChange={handleRegion}></input><br></br> <br></br>

      <lable className='lable-name'>Description</lable> <br></br>
      <input name="description"  className='value-name' value={selectregion.description || ''} onChange={handleRegion}></input><br></br> <br></br>

      <label className='lable-name'>IsActive</label>
      {
         isactive &&(
          
          <select name='active'  className='value-name' value={selectregion.active} onChange={handleRegion}>
          <option>--Select--</option>
         {
          isactive.map((d)=>(
            <option key={d.id} value={d.storeValue}>{d.codeValue}</option>
          ))
         }
          </select>
          
        )
        
      } <br></br> 
     
    
    {/* <button  id='saveRegion'>Save</button> */}
       <button id='updateRegion' onClick={updateRegion}>Update</button>

    



    </form>

    

 
        )
      }


    

    </div>
  )
}

export default RegionReview