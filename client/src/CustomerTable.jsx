import React, { useState,useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const CustomerTable = () => {
    const [customers,setCustomers]=useState("")
    const navigate=useNavigate()

    const DisplayDetails=(id)=>{
        navigate("/customer/view/"+id);
    }

    const EditDetails=(id)=>{
        navigate("/customer/edit/"+id)

    }

       const RemoveDetails=(id)=>{
        if(window.confirm("Are you sure you want to delete? ")){
            fetch("http://localhost:5000/customers/"+id,{
                method:'DELETE',
              
          
              })
              .then((res)=>{
                alert("Removed Customer Data Successfully")
                window.location.reload();
              })
              .catch((err)=>console.log(err.message))
        }
    }
    useEffect(()=>{
        fetch('http://localhost:5000/customers')
        .then((res)=>res.json())
        .then((data)=>
            setCustomers(data))
        .catch((err)=>
            console.log(err.message))
    },[])




  return (
    <div className='container'>
        <h2>Customer Records</h2>

        <div className='table-container'>
            <Link to='/customer/create' className='btn btn-add'>Add new customer</Link>

            <table>
                <thead>
                    <tr>
                        <th>Customer_Id </th>
                        <th>FirstName</th>
                        <th>LastName </th>
                        <th> Phone_Number</th>
                        <th>Address_details</th>
                        <th>City</th>
                        <th>State</th>
                        <th>Pin_code</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {customers && customers.map((item)=>(    //item,index
                        <tr key={item.Customer_Id}>
                            {/* <td>{index+1}</td> */}
                            <td>{item.Customer_Id}</td>
                            <td>{item.FirstName}</td>
                            <td>{item.LastName}</td>
                            <td>{item.Phone_Number}</td>
                            
                            <td>{item.Address_details}</td>
                            <td>{item.City}</td>
                            <td>{item.State}</td>
                            <td>{item.Pin_code}</td>
                            <td>
                                <button onClick={()=>DisplayDetails(item.Customer_Id)} className='btn btn-info'>View</button>
                                <button onClick={()=>EditDetails(item.Customer_Id)} className='btn btn-primary'>Edit</button>
                                <button onClick={()=>RemoveDetails(item.Customer_Id)} className='btn btn-danger'>Delete</button>

                            </td>

                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      
    </div>
  )
}

export default CustomerTable
