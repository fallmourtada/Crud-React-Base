import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);
      const res = await axios.post('http://localhost:8099/auth/login', formData);
      localStorage.setItem('token', res.data['access-token']);
      setError('');
      navigate('/');
      window.location.reload();
    } catch (err) {
      setError('Identifiants invalides');
    }
  };

  return (
    <div className='container'>
      <div className='row justify-content-center'>
        <div className='col-md-6 border rounded p-4 mt-2 shadow'>
          <h2 className='text-center m-4'>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className='mb-3'>
              <label className='form-label'>Username</label>
              <input type='text' className='form-control' value={username} onChange={e => setUsername(e.target.value)} required />
            </div>
            <div className='mb-3'>
              <label className='form-label'>Password</label>
              <input type='password' className='form-control' value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            <button type='submit' className='btn btn-primary'>Login</button>
            {error && <div className='text-danger mt-2'>{error}</div>}
          </form>
        </div>
      </div>
    </div>
  );
}
