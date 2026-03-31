import React, { useState, useMemo } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import "../../assets/css/userProfile.css";
import { useSelector } from 'react-redux';
import { jwtDecode } from 'jwt-decode';
import UserNavbar from './UserNavbar';
import { Link } from 'react-router-dom';

const Profile = () => {
  const userData = useSelector((state) => state.userStore.token);

  const userDetail = useMemo(() => {
    return jwtDecode(userData);
  }, [userData]);

  const [showBalance, setShowBalance] = useState(false);

  const user = userDetail.user;
  console.log(user)

  return (
    <>
      <UserNavbar />
      <div className="container mt-5 fade-in">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card user-profile-card shadow-lg border-0 rounded-4 p-4">
              <div className="d-flex align-items-center mb-4">
                <div className="avatar-placeholder me-3">
                  <i className="bi bi-person-circle fs-1 text-secondary"></i>
                </div>
                <div>
                  <h4 className="mb-0 text-primary">{user.customerName}</h4>
                  <small className="text-muted">{user.email}</small>
                </div>
              </div>

              <hr />

              <div className="mb-3">
                <strong>Phone Number:</strong>
                <div className="text-muted">{user.phoneNumber}</div>
              </div>

              <div className="mb-3">
                <strong>Address:</strong>
                <div className="text-muted">{user.address}</div>
              </div>

              <div className="mb-3">
                <strong>Account Number:</strong>
                <div className="text-muted">{user.AccountNumber}</div>
              </div>
                <div className="mb-3">
                <strong>Account Opening Date:</strong>
                <div className="text-muted">{user.Openingdate}</div>
              </div>

              <div className="mb-4">
                <strong>Balance:</strong>
                <div className="text-muted">
                  {showBalance ? user.initialBalance : '•••••••'}
                  <button
                    className="btn btn-sm btn-outline-secondary ms-2"
                    onClick={() => setShowBalance(!showBalance)}
                  >
                    {showBalance ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
              <div className='mb-4'>
                <Link to="/Transfer" className='btn btn-success'>Quick Transfer</Link>
              </div>

              {/* <div className="d-flex gap-2">
                <button className="btn btn-outline-primary" title="Edit profile">
                  Edit Profile
                </button>
                <button className="btn btn-outline-success" title="Contact user">
                  Contact
                </button>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
