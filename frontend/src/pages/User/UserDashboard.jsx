// UserDashboard.jsx
import React from 'react';
import '../../assets/css/userIndex.css';
import { FaCreditCard, FaFileAlt, FaHeadset, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useSelector } from "react-redux";
import UserNavbar from './UserNavbar';

const UserDashboard = () => {
  const user = useSelector(state => state.userStore.user);
  const balance = useSelector(state => state.userStore.Balance);

  return (
    <div className="bg-light">
      <UserNavbar />
      <main className="container py-4">
        <h2 className="mb-4">Welcome back, {user?.customerName}</h2>

        <div className="row g-4">
          <div className="col-md-4 animate-fade">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Account Balance</h5>
                <p className="fs-4">₹{balance}</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 animate-slide">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Recent Transactions</h5>
                <ul className="list-unstyled mb-0">
                  <li>Transfer to Mike - ₹500</li>
                  <li>Salary Credit - ₹3,000</li>
                  <li>Netflix - ₹500</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-4 animate-zoom">
            <div className="card shadow-sm h-100">
              <div className="card-body d-flex flex-column justify-content-between">
                <h5 className="card-title">Quick Transfer</h5>
                <Link className='btn btn-primary mt-3' to="/transfer">Send Money</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-md-6 animate-fade">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Spending Overview</h5>
                <div className="progress mb-2"><div className="progress-bar bg-success" style={{ width: '70%' }}>Food</div></div>
                <div className="progress mb-2"><div className="progress-bar bg-info" style={{ width: '50%' }}>Travel</div></div>
                <div className="progress mb-2"><div className="progress-bar bg-warning" style={{ width: '40%' }}>Shopping</div></div>
                <div className="progress"><div className="progress-bar bg-danger" style={{ width: '20%' }}>Others</div></div>
              </div>
            </div>
          </div>

          <div className="col-md-6 animate-slide">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Quick Links</h5>
                <div className="d-flex flex-wrap gap-3">
                  <button className="btn btn-outline-primary"><FaCreditCard className="me-1" /> Manage Cards</button>
                  <button className="btn btn-outline-secondary"><FaFileAlt className="me-1" /> Request Statement</button>
                  <button className="btn btn-outline-success"><FaHeadset className="me-1" /> Contact Support</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-4">
          <div className="col-md-6 animate-slide">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">Bank Announcements</h5>
                <ul className="list-unstyled">
                  <li className="mb-2">📢 System maintenance on Oct 12, 1:00 AM - 4:00 AM.</li>
                  <li className="mb-2">✅ New security updates applied.</li>
                  <li>🎉 Get 5% cashback on utility payments.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-6 animate-zoom">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title"><FaShieldAlt className="me-2" /> Security Tips</h5>
                <ul className="list-unstyled mb-0">
                  <li>✔️ Never share your PIN.</li>
                  <li>✔️ Use 2-factor authentication.</li>
                  <li>✔️ Check account activity regularly.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
