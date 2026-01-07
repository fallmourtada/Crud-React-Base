
import './App.css';
// import Sidebar from './layout/Sidebar';
import Login from './components/users/Login';
import AddUser from './components/users/AddUser';
import EditUser from './components/users/EditUser';
import ViewUser from './components/users/ViewUser';   
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'; 
import Navbar from './layout/Navbar';
import Home from './pages/Home';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import axios from 'axios';
// Intercepteur axios pour ajouter le token dans les headers
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function App() {
  const token = localStorage.getItem('token');
  return (
    <div className="App">
      <Router>
        <Navbar/>
        {/* {token && <Sidebar />} */}
        <div style={{ marginLeft: token ? '220px' : 0 }}>
          <Routes>
            {!token && <Route path="*" element={<Login />} />}
            <Route exact path='/login' element={<Login/>}/>
            {token && <>
              <Route exact path='/' element={<Home/>}/>
              <Route exact path='/adduser' element={<AddUser/>}/>
              <Route exact path='/edituser/:id' element={<EditUser/>}/>
              <Route exact path='/viewuser/:id' element={<ViewUser/>}/>
            </>}
          </Routes>
        </div>
      </Router>
    </div>
  );
}

export default App;
