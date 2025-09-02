import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const EditCustomer = () => {
  const{customerid}=useParams()
  console.log(customerid)
  const[id,setId]=useState("")
  const[name,setName]=useState("")
  const[lastname,setLastName]=useState("")
  const[place,setPlace]=useState("")
  const[phone,setPhone]=useState("")
  const[city,setCity]=useState("")
  const[state,setState]=useState("")
  const[pincode,setPincode]=useState("")  
  const[validation,setValidation]=useState(false)
  const navigate=useNavigate()

  useEffect(()=>{
    fetch("http://localhost:5000/customers/"+customerid)
    .then((res)=>res.json())
    .then((data)=>{
      setId(data.Customer_Id)
      setName(data.FirstName)
      setLastName(data.LastName)
      setPhone(data.Phone_Number)
      setPlace(data.Address_details)
      setCity(data.City)
      setState(data.State)
      setPincode(data.Pin_code)    

    })
    .catch((err)=>console.log(err.message))
  },[customerid])

   const handleSubmit=(e)=>{
    e.preventDefault();
    const customerData = {
      FirstName: name,
      LastName: lastname,
      Phone_Number: phone,
      Address_details: place,
      City: city,
      State: state,
      Pin_code: pincode
      };
      console.log(customerData);


    fetch("http://localhost:5000/customers/"+customerid,{
      method:'PUT',
      headers:{
        "content-type":"application/json"
      },
      body:JSON.stringify({
        FirstName: name,
      LastName: lastname,
      Phone_Number: phone,

      })

    })
    .then((res)=>res.json())
    .then(() => {
      // 2. Update address info
      return fetch("http://localhost:5000/customers/" + customerid + "/address", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Address_details: place,
          City: city,
          State: state,
          Pin_code: pincode,
        }),
      });
    })
    .then((res) => res.json())
    .then(() => {
      alert("Customer Data Updated Successfully")
      navigate("/")
    })
    .catch((err)=>console.log(err.message))
  } 

  

  return (
    <div className='container'>
    <h2>Edit Customer Details</h2>

    <form  onSubmit={handleSubmit} >
      <label htmlFor='id'>Customer_Id </label>
      <input type='text' id='id' name='id' onChange={e=>setId(e.target.value)} value={id} required onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
      {id.length===0 &&  validation && <span className='errMsg'>Please Enter Your Id </span>}<br/>

      <label htmlFor='name'>FirstName </label>
      <input type='text' id='name' name='name' onChange={e=>setName(e.target.value)} value={name} required onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
      {name.length===0 &&  validation && <span className='errMsg'>Please Enter Your FirstName </span>}<br/>

      <label htmlFor='lastname'>LastName</label>
      <input type='text' id='name' name='name' onChange={e=>setLastName(e.target.value)} value={lastname} onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
      {lastname.length===0 && validation && <span className='errMsg'>Please Enter Your LastName </span>}<br/>

      <label htmlFor='phone'>Phone_Number</label>
        <input type='text' id='phone' name='phone' onChange={e=>setPhone(e.target.value)} value={phone} onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
        {phone.length===0 && validation && <span className='errMsg'>Please Enter Your Phone </span>}<br/>

         <label htmlFor='place'>Address_details</label>
        <input type='text' id='place' name='place' onChange={e=>setPlace(e.target.value)} value={place} onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
        {place.length===0 && validation && <span className='errMsg'>Please Enter Your Address</span>}<br/>

        <label htmlFor='city'>City</label>
        <input type='text' id='city' name='city' onChange={e=>setCity(e.target.value)} value={city} onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
        {city.length===0 && validation && <span className='errMsg'>Please Enter Your City </span>}<br/>
        
        <label htmlFor='state'>State</label>
        <input type='text' id='state' name='state' onChange={e=>setState(e.target.value)} value={state} onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
        {state.length===0 && validation && <span className='errMsg'>Please Enter Your state </span>}<br/>
        
        <label htmlFor='pincode'>Pin_code</label>
        <input type='text' id='pincode' name='pincode' onChange={e=>setPincode(e.target.value)} value={pincode} onMouseDown={()=>setValidation(true)} style={{width:'100%'}}/>
        {pincode.length===0 && validation && <span className='errMsg'>Please Enter Your Pincode </span>}<br/>

      <div style={{marginTop:'20px'}}>
        <button className='btn btn-primary'>Update</button>
        <Link to='/' className='btn btn-danger'>Back</Link>        

      </div>

    </form>

    
  </div>
  )
}

export default EditCustomer
