import logo from './logo.svg';
import './App.css';
import Main from './componenets/Main';
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Login from './componenets/Login';
import Headers from './componenets/Headers';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from "axios";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

 axios.defaults.withCredentials = true;
function App() {
  
  return (
    <>
 <BrowserRouter>
 <Headers/>
 <ToastContainer
        position="bottom-left"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
 />
 </BrowserRouter>

      

 </>
  );
}

export default App;
