// import React from 'react';
// import { Link } from 'react-router-dom';

// // FontAwesome CDN (à ajouter dans public/index.html si pas déjà fait)
// // <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

// export default function Sidebar() {
//   return (
//     <div className="bg-gradient border-end vh-100" style={{width: '220px', position: 'fixed', top: 0, left: 0, background: 'linear-gradient(135deg, #007bff 60%, #6c757d 100%)', color: '#fff'}}>
//       <div className="sidebar-heading text-center py-4 fs-4 fw-bold border-bottom" style={{letterSpacing: '2px'}}>
//         <i className="fa fa-shopping-cart me-2"></i>E-Commerce
//       </div>
//       <div className="list-group list-group-flush mt-3">
//         <Link to="/" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-tachometer-alt me-2"></i> Dashboard
//         </Link>
//         <Link to="/products" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-box-open me-2"></i> Products
//         </Link>
//         <Link to="/orders" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-shopping-bag me-2"></i> Orders
//         </Link>
//         <Link to="/customers" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-users me-2"></i> Customers
//         </Link>
//         <Link to="/adduser" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-user-plus me-2"></i> Add User
//         </Link>
//         <Link to="/profile" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-user me-2"></i> Profile
//         </Link>
//         <Link to="/settings" className="list-group-item list-group-item-action bg-transparent text-white py-3 px-4" style={{border: 'none'}}>
//           <i className="fa fa-cog me-2"></i> Settings
//         </Link>
//       </div>
//       <style>{`
//         .list-group-item-action:hover {
//           background: rgba(255,255,255,0.1) !important;
//           color: #ffc107 !important;
//           transition: background 0.2s, color 0.2s;
//         }
//       `}</style>
//     </div>
//   );
// }
