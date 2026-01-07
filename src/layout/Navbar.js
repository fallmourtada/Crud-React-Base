import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload(); // Pour forcer le refresh et la redirection
  };
  
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <Link className="navbar-brand" to="/">Full Stack Application</Link>
        <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="d-flex ms-auto">
          <Link className='btn btn-outline-light my-2 my-sm-0' to='/adduser'>Add User</Link>
          <button className='btn btn-outline-danger my-2 my-sm-0 ms-2' onClick={handleLogout}>Logout</button>
        </div>

      </nav>
    </div>
  );
}
