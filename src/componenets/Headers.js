import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Main from './Main'
import Home from './Home'
import Register from './Register'
import Login from './Login'
import BussinessUnitMain from './BussinessUnitMain'
import Address from './Address'
import Region from './Region'
import Country from './Country'
import Zone from './Zone'
import State from './State'
import District from './District'
import Teritory from './Teritory'
import AddressEnterprise from './AddressEnterprise'
import Enterprise from './Enterprise'
import BussinessUnitReview from './BussinessUnitReview'
import RegionReview from './RegionReview'
import CountryReview from './CountryReview'
import ZoneREview from './ZoneREview'
import StateReview from './StateReview'
import DistrictReview from './DistrictReview'
import TeritoryReview from './TeritoryReview'
import EnterpriseReview from './EnterpriseReview'
import PersonalManagement from './PersonalManagement'
import AddressPearsonal from './AddressPearsonal'
import PersonReview from './PersonReview'
import AssignRoleToEmp from './AssignRoleToEmp'

// import Catalogue from './Catalogue'
import ServiceCatalouge from './Catalouge/ServiceCatalouge'

import ServiceType from './Catalouge/ServiceType'
import ServiceSkv from './Catalouge/ServiceSkv'
import ProductGroup from './Catalouge/ProductGroup'
import ProductType from './Catalouge/ProductType'
import ProductSkv from './Catalouge/ProductSkv'
import Catalouge from './Catalouge/Catalogue'
import PersonAssign from './PersonAssign'
import ServiceGroup from './Catalouge/ServiceGroup'
import Contact from './CustomerContact/Contact'
import ContactAddress from './CustomerContact/ContactAddress'
import ContactReview from './CustomerContact/ContactReview'
import Lead from './Lead'
import PersonAssignTerritory from './PersonAssignTerritory'
import LeadDashBoard from './LeadDashBoard'
import LeadDashNav from './LeadDashNav'
import RegionAddress from './RegionAddress'
import LeadGlance from './LeadGlance'
import LeadStatus from './LeadStatus'
import TaskFollowUp from './TaskFollowUp'
import LeadReview from './LeadReview'
import Catalogue from './Catalouge/Catalogue'
import CustomerRegistration from './CustomerRegistration'
import PearsonRoleAssign from './PearsonRoleAssign'

import ForgotPassword from './ForgotPassword'
import ResetPassword from './ResetPassword'
import ChangePassword from './ChangePassword'
import EnterpriseLoginTail from './EnterpriseLoginTail'
import PearsonDraft from './PearsonDraft'

import AddressPearsonalDraft from './AddressPearsonalDraft'
import PearsonalBussiness from './PearsonalBussiness'
import AddressPearsonalBussiness from './AddressPearsonalBussiness'

// import PearsonalManagementFirst from './PearsonalManagementFirst'

const Headers = () => {
  return (
    <>
        

    <div className='sidebar'>


      <nav>
        <Link to='/register'></Link>
        {/* <Link to='/login'></Link> */}
        {/* <Link to="/">Home</Link> |{" "} */}
        {/* <h3>Define Enterprise</h3> */}
        {/* <h3>Define Teritoty</h3> */}
        {/* <Link to="/">Home</Link> <br></br> */}
        {/* <Link to='/bussinessUnits'>bussinessUnit</Link> */}
      </nav>

      <Routes>
       <Route path='/enterprise' element={<Enterprise/>}></Route>
         {/* <Route path='/enterprise/:buids' element={<Enterprise/>}></Route> */}
      {/* <Route path='/login' element={<Login/>}></Route> */}
      <Route path='/' element={<Register/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/forgot-password' element={<ForgotPassword/>}></Route>
      <Route path='/reset-password' element={<ResetPassword/>}> </Route>
      <Route path='/change/password' element={<ChangePassword/>}></Route>
      <Route path='/main' element={<Main/>}></Route>
      <Route path='/bussinessunit' element={<BussinessUnitMain/>}></Route>
        {/* <Route path='/bussinessunit/:buids' element={<BussinessUnitMain/>}></Route> */}
      <Route path='/address/bussinessunit' element={<Address/>}></Route>

      {/* <Route path='/region/:buids' element={<Region/>}></Route> */}
      <Route path='/region' element={<Region/>}></Route>
      
      <Route path='/country' element={<Country/>}></Route>
       {/* <Route path='/country/:buids' element={<Country/>}></Route> */}

      <Route path='/zone' element={<Zone/>}></Route>
       {/* <Route path='/zone/:buids' element={<Zone/>}></Route> */}

      <Route path='/state' element={<State/>}></Route>
      {/* <Route path='/state/:buids' element={<State/>}></Route> */}

      <Route path='/district' element={<District/>}></Route>
      {/* <Route path='/district/:buids' element={<District/>}></Route> */}

      <Route path='/teritory' element={<Teritory/>}></Route>
      {/* <Route path='/teritory/:buids' element={<Teritory/>}></Route> */}

      <Route path='/address/enterprise' element={<AddressEnterprise/>}></Route>
      <Route path='/bussinessunit/review' element={<BussinessUnitReview/>}></Route>
      <Route path='/region/review' element={<RegionReview/>}></Route>
      <Route path='/country/review' element={<CountryReview/>}></Route>
      <Route path='/zone/review' element={<ZoneREview/>}></Route>
      <Route path='/state/review' element={<StateReview/>}></Route>
      <Route path='/district/review' element={<DistrictReview/>}></Route>
      <Route path='/teritory/review' element={<TeritoryReview/>}></Route>
      <Route path='/enterprise/review' element={<EnterpriseReview/>}></Route>


   
      {/* <Route path='/bussinessunit/review/:buids' element={<BussinessUnitReview/>}></Route>
      <Route path='/region/review/:buids' element={<RegionReview/>}></Route>
      <Route path='/country/review/:buids' element={<CountryReview/>}></Route>
      <Route path='/zone/review/:buids' element={<ZoneREview/>}></Route>
      <Route path='/state/review/:buids' element={<StateReview/>}></Route>
      <Route path='/district/review/:buids' element={<DistrictReview/>}></Route>
      <Route path='/teritory/review/:buids' element={<TeritoryReview/>}></Route>
      <Route path='/enterprise/review/:buids' element={<EnterpriseReview/>}></Route> */}
      
      
      <Route path='/add/employee' element={<PersonalManagement/>}></Route>

      <Route path='/add/employee/draft' element={<PearsonDraft/>}></Route>

      <Route path='/employee/draft/address' element={<AddressPearsonalDraft/>}></Route>

      <Route path='/employee/bussiness' element={<PearsonalBussiness/>}></Route>

      <Route path='/employee/bussiness/address' element={<AddressPearsonalBussiness/>}></Route>

      {/* <Route path='/add/employee/first' element={<PearsonalManagementFirst/>}></Route> */}
      <Route path='/address/person' element={<AddressPearsonal/>}></Route>
      <Route path='/person/review' element={<PersonReview/>}></Route>
      <Route path='/assign/role' element={<PearsonRoleAssign/>}></Route>
      <Route path='role/assign' element={<AssignRoleToEmp/>}></Route>
      <Route path='/assign/territory' element={<PersonAssignTerritory/>}></Route>

      {/* <Route path='/add/employee/:buids' element={<PersonalManagement/>}></Route>
      {/* <Route path='/add/employee/first' element={<PearsonalManagementFirst/>}></Route> */}
      {/* <Route path='/address/person/:buids' element={<AddressPearsonal/>}></Route>
      <Route path='/person/review/:buids' element={<PersonReview/>}></Route>
      <Route path='/assign/role/:buids' element={<PearsonRoleAssign/>}></Route>
      <Route path='role/assign/:buids' element={<AssignRoleToEmp/>}></Route>
      <Route path='/assign/territory/:buids' element={<PersonAssignTerritory/>}></Route> */} 

      {/* <Route path='/catalouge' element={<Catalouge/>}></Route> */}
      <Route path='/catalogue' element={<Catalogue/>}></Route>
      <Route path='/catalogue/service' element={<ServiceCatalouge/>}></Route>
      <Route path='/catalogue/service/group' element={<ServiceGroup/>}></Route>
      <Route path='catalogue/service/type' element={<ServiceType/>}></Route>
      <Route path='/catalogue/service/skv' element={<ServiceSkv/>}></Route>
      <Route path='/catalogue/product/group' element={<ProductGroup/>}></Route>
      <Route path='/catalogue/product/type' element={<ProductType/>}></Route>
      <Route path='/catalogue/product/skv' element={<ProductSkv/>}></Route>

      {/* <Route path='/catalogue/:buids' element={<Catalogue/>}></Route>
      <Route path='/catalogue/service/:buids' element={<ServiceCatalouge/>}></Route>
      <Route path='/catalogue/service/group/:buids' element={<ServiceGroup/>}></Route>
      <Route path='catalogue/service/type/:buids' element={<ServiceType/>}></Route>
      <Route path='/catalogue/service/skv/:buids' element={<ServiceSkv/>}></Route>
      <Route path='/catalogue/product/group/:buids' element={<ProductGroup/>}></Route>
      <Route path='/catalogue/product/type/:buids' element={<ProductType/>}></Route>
      <Route path='/catalogue/product/skv/:buids' element={<ProductSkv/>}></Route> */}


  

      <Route path='/assign/bussinessunit' element={<PersonAssign/>}></Route>

      <Route path='/contact' element={<Contact/>}></Route>
       <Route path='/contact/:buids' element={<Contact/>}></Route>

      <Route path='/contact/address' element={<ContactAddress/>}></Route>
      <Route path='/contact/review' element={<ContactReview/>}></Route>
      {/* <Route path='/contact/review/:buids' element={<ContactReview/>}></Route> */}

      <Route path='/lead' element={<Lead/>}></Route>
       {/* <Route path='/lead/:buids' element={<Lead/>}></Route> */}

      {/* <Route path='/lead/dashboard/:buids' element={<LeadDashBoard/>}></Route> */}
       <Route path='/lead/dashboard' element={<LeadDashBoard/>}></Route>

      {/* <Route path='/lead/dashboard/nav/:buids' element={<LeadDashNav/>}></Route> */}
       <Route path='/lead/dashboard/nav' element={<LeadDashNav/>}></Route>

      <Route path='/region/addresss' element={<RegionAddress/>}></Route>

      <Route path='/lead/glance' element={<LeadGlance/>}></Route>
      {/* <Route path='/lead/glance/:buids' element={<LeadGlance/>}></Route> */}

      <Route path='/lead/status' element={<LeadStatus/>}></Route>
      {/* <Route path='/lead/status/:buids' element={<LeadStatus/>}></Route> */}

      <Route path='/task/followup' element={<TaskFollowUp/>}></Route>

      <Route path='/leads/review' element={<LeadReview/>}></Route>
      {/* <Route path='/leads/review/:buids' element={<LeadReview/>}></Route> */}

      <Route path='/bussiness/tail' element={<EnterpriseLoginTail/>}></Route>
      {/* <Route path='/customer/registration' element={<CustomerRegistration/>}></Route> */}



       

      </Routes>
  
   </div>

    </>
  )
}

export default Headers