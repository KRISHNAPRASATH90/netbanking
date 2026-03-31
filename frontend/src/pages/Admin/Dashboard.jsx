import React from 'react';
import { Link, useLocation,useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { adminLogout } from "../../Slicers/adminSlice";
import { persistor } from '../../Store/Store';
import axios from 'axios';

const Dashboard = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const valueData = useSelector((state) => state.adminStore.admin);
  console.log(valueData);

  const handleLogout = async() => {
    console.log("logout worked");
    const res = await axios.get("http://localhost:3000/admin/logout", { withCredentials: true });
    console.log(res.data.status);
    dispatch(adminLogout());
    await persistor.purge();
    navigate("/adminLogin");
    
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/add-customer', label: 'Add Customer' },
    { path: '/view-customers', label: 'View Customers' },
    { path: '/Transection', label: 'Transaction' },
    // { path: '/reports', label: 'Reports' },
    { label: 'Logout', onClick: handleLogout, danger: true },
  ];

  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 bg-light" style={{ width: '250px', height: '100vh' }}>
      <h4 className="text-center mb-4">Admin Panel</h4>
      <ul className="nav nav-pills flex-column gap-2">
        {menuItems.map((item, index) => (
          <li key={index} className="nav-item">
            {item.onClick ? (
              <a
                onClick={item.onClick}
                className={`nav-link ${item.danger ? 'text-danger' : 'text-dark'}`}
                style={{ padding: '10px 15px', borderRadius: '5px', cursor: 'pointer' }}
              >
                {item.label}
              </a>
            ) : (
              <Link
                to={item.path}
                className={`nav-link ${item.danger ? 'text-danger' : 'text-dark'} ${
                  location.pathname === item.path ? 'active' : ''
                }`}
                style={{ padding: '10px 15px', borderRadius: '5px' }}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
