import axios from 'axios';
import React, { useEffect,useState} from 'react'
import {Link, useParams} from "react-router-dom";
const ViewUser = () => {

  const[user,setUser]=useState({  //to store and manage data.
    name:"",
    trophies:"",
    captainNameString:""
  })


  const{id}=useParams();     //getting specific user with specific id
  
  useEffect(()=>{   //runs code after the component appears on screen.

    loadUser()
  },[]);

  const loadUser=async()=>{
    const result = await axios.get(`http://localhost:8080/user/${id}`);
    setUser(result.data);  ///Contains the user data returned by backend.
  };

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
          <h2 className='text-center m-4'>User details</h2>

          <div className='card'>
            <div className='card-header'>
              Details of user id : {user.id}
              <ul className='list-group list-group-flush'>
                <li className='list-group-item'>
                  <b>Name:</b>
                   {user.name}     {/*prints the name */}
                </li>


                <li className='list-group-item'>
                  <b>Trophy:</b>
                  {user.trophies}    {/*prints the trophies */}
                </li>
                <li className='list-group-item'>
                  <b>Captain name:</b>
                  {user.captainNameString}    {/*prints the captainNameString */}
                </li>
              </ul>
            </div>
          </div>

          
          <Link className="btn btn-primary my-2" to={"/"}>
          Back to home
          </Link>
         </div>
       </div>
    </div>
  )
}

export default ViewUser