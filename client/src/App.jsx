import React from 'react'
import { Routes,Route } from 'react-router-dom'
import CustomerTable from './CustomerTable'
import CreateCustomer from './CreateCustomer'
import EditCustomer from './EditCustomer'
import ViewCustomer from './ViewCustomer'
import './App.css';

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<CustomerTable/>} />
        <Route path='/customer/create' element={<CreateCustomer/>} />
        <Route path='/customer/edit/:customerid' element={<EditCustomer/>} />
        <Route path='/customer/view/:customerid' element={<ViewCustomer/>} />
      </Routes>
      
    </div>
  )
}

export default App

