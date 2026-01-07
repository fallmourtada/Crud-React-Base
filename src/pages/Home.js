import React from 'react'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

export default function Home() {
  const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);



  const loadUsers = async () => {
    try {
      const result = await axios.get("http://localhost:8099/api/v1/users");
      setUsers(result.data);
    } catch (error) {
      console.error("Erreur lors du chargement des utilisateurs", error);
    }
  }


  const deleteUser = async (id) => {
    try {
      await axios.delete(`http://localhost:8099/api/v1/users/${id}`);
      loadUsers();
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur", error);
    }
  };



  return (
    <div className='container'>
    <div className='py-4'>
  <table className="table bordered shadow">
    <thead>
      <tr>
        <th scope="col">S.N</th>
        <th scope="col">Username</th>
        <th scope="col">Name</th>
        <th scope="col">Email</th>
        <th scope="col">Action</th>
      </tr>
    </thead>
    <tbody>
      {users.map((user, index) => (
        <tr key={user.id}>
          <th scope="row">{index + 1}</th>
          <td>{user.username}</td>
          <td>{user.name}</td>
          <td>{user.email}</td>
            <td>
                <Link to={`/viewUser/${user.id}`} className='btn btn-primary mx-2'>View</Link>
                <Link to={`/editUser/${user.id}`} className='btn btn-outline-primary mx-2'>Edit</Link>
                <button className='btn btn-danger mx-2' onClick={() => deleteUser(user.id)}>Delete</button>
            </td>
        </tr>
      ))}
    </tbody>
  </table>
      
    </div>
    </div>
  )
}
