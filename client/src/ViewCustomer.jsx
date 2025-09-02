import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const ViewCustomer = () => {
  const{customerid}=useParams()
  // console.log(customerid)
  const[customerData,setCustomerdata]=useState({})
  // console.log(customerData)

  useEffect(()=>{
    fetch("http://localhost:5000/customers/"+customerid)
    .then((res)=>res.json())
    .then((data)=>setCustomerdata(data))
    .catch((err)=>console.log(err.message))
  },[])
  return (
    <div className='container'>
      <h2>Customer Details</h2>
      {customerData && <div className='details'>
        <p><strong>Customer_Id : </strong> {customerData.Customer_Id} </p>
        <p><strong>FirstName : </strong> {customerData.FirstName} </p>
        <p><strong>LastName : </strong> {customerData.LastName} </p>        
        <p><strong>Phone_Number : </strong> {customerData.Phone_Number} </p>
        <p><strong>Address_details : </strong> {customerData.Address_details} </p>
        <p><strong>City : </strong> {customerData.City} </p>
        <p><strong>State : </strong> {customerData.State} </p>
        <p><strong>Pin_code : </strong> {customerData.Pin_code} </p>
      </div>}
      <Link to='/' className='btn btn-danger'>Back</Link>        
      </div>
  )
}

export default ViewCustomer
