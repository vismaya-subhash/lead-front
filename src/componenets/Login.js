import React, {  useEffect } from 'react'
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import './Login.css'
import { useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import { jwtDecode } from "jwt-decode";
import { FiRefreshCw } from "react-icons/fi";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { getActiveTower, tower_details } from './TowerConfig'
import { useDispatch } from "react-redux";
import { setBusinessUnitId, setBusinessUnitName } from "../store/businessUnitSlice";

const Login = () => {

const PORT = process.env.REACT_APP_BACKEND_PORT;
const BASE_URL = process.env.REACT_APP_BASE_URL;
// 




const[towerName,setTowerName]=useState("")
const[currentTower,CurrentTower]=useState({})
const[towerDetails,setTowerDetails]=useState([])

const [checkEnterprise,setCheckEnterprise]=useState(false)
const[sUrl,setSUrl]=useState("")

const[input,setInput]=useState({
  email:"",
  password:""
})

const[captcha,setCaptcha]=useState(null)
const[userCaptch,setUserCaptcha]=useState("")

const[showPassword,setShowPassword]=useState(false)

const [captchaUrl, setCaptchaUrl] = useState("");
const [captchaId, setCaptchaId] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();


const activeTowerObj=getActiveTower();
const activeTower=activeTowerObj?.tower

console.log("Active tower object:", activeTowerObj);

useEffect(() => {
  const activeTowerObj = getActiveTower();
  const activeTower = activeTowerObj?.tower;

  if (activeTowerObj) {
    console.log("active tower available", activeTower);
    const serverUrl = activeTowerObj.server;
    console.log("server url", serverUrl);

    sessionStorage.setItem("serverUrl", serverUrl);
  } else {
    console.log("No active tower found");
  }
}, [activeTowerObj]);


// useEffect(() => {
//   const activeTowerObj = getActiveTower();

//   if(activeTowerObj){
//     const serverUrl = activeTowerObj.server;
//     setCaptchaUrl(`${serverUrl}/captcha?${Date.now()}`);
//     console.log("Captcha URL:", captchaUrl);
//   }

// }, []);

// useEffect(() => {
//   const activeTowerObj = getActiveTower();

//   if (activeTowerObj) {
//     const serverUrl = activeTowerObj.server;
//     const url = `${serverUrl}/captcha?${Date.now()}`;

//     console.log("Setting Captcha URL:", url); // ✅ correct log
//     setCaptchaUrl(url);
//   }
// }, [activeTowerObj]);



useEffect(() => {
  fetchCaptcha();
}, []);

const fetchCaptcha = async () => {
  const activeTowerObj = getActiveTower();
  if (!activeTowerObj) return;

  const serverUrl = activeTowerObj.server;

  const res = await axios.get(`${serverUrl}/captcha`);

  setCaptchaId(res.data.captchaId);   // ✅ IMPORTANT
  setCaptchaUrl(`data:image/png;base64,${res.data.image}`); // ✅ image
};

const handleChange=(e)=>{

 const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));


}


  const handleLogin = async(e) => {
    e.preventDefault(); // prevent page refresh

  
    try {
       

    const activeTowerObj = getActiveTower();

      if (!activeTowerObj) {
        toast.warning("Tower not selected");
        return;
      }

      const serverUrl = activeTowerObj.server;




      const loginResponse= await axios.post(`${serverUrl}/login`,{
        email: input.email,
        password: input.password,
        captcha: userCaptch,
        captchaId: captchaId 
      },
      {
        withCredentials: true
      })

        console.log("LOGIN RESPONSE DATA:", loginResponse.data);
        console.log("captchaId sending:", captchaId);
        console.log("captcha input:", userCaptch);
   
          const { token, tower } = loginResponse.data;



        if (!token) {
          toast.error("Invalid login response");
          return;
        }

      const decoded = jwtDecode(token);

        // Store token & role
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("roles", JSON.stringify(decoded.role));
        
        console.log("login user roles", decoded.roles);
        sessionStorage.setItem("buid", decoded.buid);
        sessionStorage.setItem("buName", decoded.buName);
        dispatch(setBusinessUnitId(decoded?.buid || ""));
        dispatch(setBusinessUnitName(decoded?.buName || ""));
        

     const buResponse= await axios.get(`${serverUrl}/check/status`,{
        headers:{
         Authorization:`Bearer ${token}`
       }
     })
      console.log("enterprise created ?",buResponse.data)

      const {enterpriseCreate,bussinessUnitCreate,regionCreate}=buResponse.data;


     if(decoded.role.includes("ENTERPRISE_ADMIN")){
           if(enterpriseCreate ){
              navigate("/bussiness/tail")
            }
            
            else if(!enterpriseCreate){
              navigate("/enterprise")
            }

            // else if(bussinessUnitCreate){
            //   navigate("/lead/dashboard")
            // }

     }

          else if (
          decoded.role === "BUSSINESS_ADMIN" 
          // decoded.role === "HR_MANAGER" ||
          // decoded.role === "LEAD_ANALYST"
        )
        {
         if(!regionCreate){
              navigate("/region")
            }
            else {
              navigate("/lead/dashboard")
          }
       

     }

        else{
            navigate("/lead/dashboard")
          }


      

    } catch (error) {
        console.error("Login failed:", error);
        console.log("FULL ERROR:", error.response);
        console.log("ACTUAL ERROR:", error.response?.data);
        const msg = error.response?.data;

          // if (msg === "Invalid Captcha") {
          //   toast.error("Wrong captcha, try again");
          // }

        const serverUrl = getActiveTower()?.server;

        // ✅ ALWAYS refresh captcha after failure
        // if (serverUrl) {
        //   setCaptchaUrl(`${serverUrl}/captcha?${Date.now()}`);
        // }
        fetchCaptcha();

        // ✅ clear input
        setUserCaptcha("");

        // better message
        if (error.response?.data === "Error: Invalid Captcha") {
          toast.error("Wrong captcha, try again");
        } else if (error.response?.data === "Error: Bad credentials") {
          toast.error("Wrong email or password");
        } else {
          toast.error("Login failed");
        }
            
  }

}



// const refreshCaptcha = () => {
//   const activeTowerObj = getActiveTower();

//   if (activeTowerObj) {
//     const serverUrl = activeTowerObj.server;
//     setCaptchaUrl(`${serverUrl}/captcha?${Date.now()}`);
//   }

//   setUserCaptcha(""); // clear input
// };

const refreshCaptcha = () => {
  fetchCaptcha();   // ✅ call API
  setUserCaptcha("");
};

  return (
    <div className='loginDiv'>

 <form onSubmit={handleLogin} className='login-form'>
  <h1 className='loginLabel'>Sign In</h1>
   <p className='login-description-label'> Enter your credential to continue</p>
  <label className='login-label'>Username</label>
      <input   type="text"   placeholder="Username" name='email'
      onChange={handleChange} className='form-input'/> <br></br>

        <label className='login-label'>Password</label>

      <input  type={showPassword ? "text" : "password"} placeholder="Password"  
        onChange={handleChange}  className='form-input' name='password'/> <br></br>
        <button type='button' id='passwordShown' onClick={()=>{setShowPassword(!showPassword)}}>{showPassword ? <FaEyeSlash /> : <FaEye />}</button>
        
         <span className='forgotPassword'    onClick={() => navigate("/forgot-password")}>  Forgot password?</span> <br></br>

        {/* <img src={captchaUrl}   style={{marginLeft:"30px",marginTop:"50px"}} /> */}
        {captchaUrl && (
        <img  src={captchaUrl} className='captchaImg'     alt="captcha" />)}

        <button  type="button" onClick={refreshCaptcha}  id='refreshButton'> <FiRefreshCw /></button>

      <input
      type="text"
      placeholder="Enter Captcha" className='form-input' style={{ width: "350px",marginTop:"20px"}}
      onChange={(e)=>setUserCaptcha(e.target.value)}
      />
      <button type="submit" id='login-id'>Login</button>
      <br></br>
      {/* <span   style={{ cursor: "pointer", color: "blue" ,marginLeft:"26px"}} onClick={() => navigate("/")}>  New User? Create new Account</span> */}
  
       
     <label  className='already'>New User..? </label><span
  style={{ cursor: "pointer", color: "blue" }}
  onClick={() => navigate("/")}
>
    Create a Account
</span>
  
  
    </form>


    </div>
  )
}

export default Login