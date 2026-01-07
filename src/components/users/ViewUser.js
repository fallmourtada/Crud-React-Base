import React from 'react'
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';   


export default function ViewUser() {
    const {id} = useParams();
    const [user,setUsers] = useState({
        name:"",
        username:"",
        email:""
    });

    const loadUsers = async () => {
        const result = await axios.get(`http://localhost:8099/api/v1/users/${id}`);
        setUsers(result.data);
    }

    
    useEffect(() => {
        loadUsers();
        // eslint-disable-next-line
    }, [id]);


  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                <h2 className='text-center m-4'>User Details</h2>  
                <div className='card'>
                    <div className='card-header'>
                        Details of user id : {user?.id}       
                    <ul className='list-group list-group-flush'>
                        <li className='list-group-item'>
                            <b>Name :</b>   {user?.name}
                        </li>
                        <li className='list-group-item'>
                            <b>UserName :</b>   {user?.username}
                        </li>
                        <li className='list-group-item'>
                            <b>Email :</b>   {user?.email}
                        </li>
                    </ul>
                    </div>
                </div>
                <Link className='btn btn-primary my-2' to={'/'}>Back to Home</Link>
            </div>
        </div>
    </div>
  )
}
