import React, { useEffect, useState } from 'react';

import axios from "axios";


import {useNavigate,useParams} from "react-router-dom";

const EditUser = () => {

  let navigate=useNavigate()

  const {id}=useParams()

  const[user,setUser]=useState({
    name:"",
    trophies:"",
    captainNameString:""
  })

  const{name,trophies,captainNameString}=user;

  const onInputChange=(e)=>{

    setUser({...user,[e.target.name]:e.target.value})

  }
  useEffect(()=>{
    loadUser();
  },[]);

  const onSubmit=async(e)=>{//Update user
    e.preventDefault();
    await axios.put(`http://localhost:8080/update/${id}`, user);

    navigate("/")
  };
  
  const loadUser=async()=>{//Fetch user data)
    const result = await axios.get(`http://localhost:8080/user/${id}`);

    setUser(result.data)
  }



  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
          <h2 className='text-center m-4'>Edit user</h2>

          <form onSubmit={(e)=>onSubmit(e)}>
          <div className='mb-3'>
            <label htmlFor='name' className='form-label'>
              name
            </label>
            <input type={'text'} className='form-control' placeholder='enter your name' name='name' value={name} onChange={(e)=>onInputChange(e)}/>
          </div>
 

          <div className='mb-3'>
            <label htmlFor='trophies' className='form-label'>
              trophies
            </label>
            <input type={'text'} className='form-control' placeholder='enter your trophies' name='trophies' value={trophies} onChange={(e)=>onInputChange(e)}/>
          </div>


          <div className='mb-3'>
            <label htmlFor='captainNameString' className='form-label'>
              captainNameString
            </label>
            <input type={'text'} className='form-control' placeholder='enter your captainNameString' name='captainNameString' value={captainNameString} onChange={(e)=>onInputChange(e)}/>
          </div>

          <button type='submit' className='btn btn-outline-primary'>Submit</button>

          <button type='submit' className='btn btn-outline-danger mx-2'>Cancel</button>
          </form>

        </div>
      </div>
    </div>
  )
}

export default EditUser