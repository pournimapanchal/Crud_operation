import React, { useEffect, useState } from 'react'
import axios from "axios";
import { Link, useParams } from 'react-router-dom';
const Home = () => {

    const [users,setUsers]=useState([]);


    const {id}=useParams()  //runs code when the component loads.
    useEffect(()=>{   //is a function that fetches the user list.
        loadUsers();
    },[]);

    const loadUsers = async()=>{
        const result=await axios.get("http://localhost:8080/all");
        setUsers(result.data);
    };


    const deleteUser=async(id)=>{
      await axios.delete(`http://localhost:8080/${id}`)

      loadUsers()
    }


  return (

    <div className='container'>
        <div className='py-4'>
           <table className="table border shadow">


  <thead>

    <tr>
      <th scope="col">#</th>
      <th scope="col">Name</th>
      <th scope="col">tropies</th>
      <th scope="col">captain_name</th>
      <th scope="col">Action</th>
    </tr>

  </thead>

  <tbody>
    {
        users.map((user,index)=>(
            <tr>
                    <th scope="row" key={index}>{index+1}</th>
                    <td>{user.name}</td>
                    <td>{user.trophies}</td>
                    <td>{user.captainNameString}</td>
                    <td>
                      
                      <Link className='btn btn-primary mb-2' to={`/viewuser/${user.id}`}>View</Link>
                      {/* <Link to={`/viewuser/${user.id}`} className="btn btn-primary">View</Link> */}

                      <Link className='btn btn-outline-primary mx-2'
                      to={`/edituser/${user.id}`}>edit</Link>


                      <button className='btn btn-danger mx-2'
                       onClick={()=>deleteUser(user.id)}>delete</button>
                    </td>
            </tr>
        )
    )
    }
                        {/* map will create a new array */}
  </tbody>


</table>
        </div>
    </div>
  )
}

export default Home