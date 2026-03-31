import React, { useState, useMemo } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../assets/css/userTransfer.css';
import UserNavbar from './UserNavbar';
import { useSelector, useDispatch } from 'react-redux';
import axios from 'axios';
import {jwtDecode} from 'jwt-decode'; 
import { userLogin } from '../../Slicers/userSlice';

const Transfer = () => {
  const token = useSelector(state => state.userStore.token);
  const dispatch = useDispatch();

  const userDetail = useMemo(() => jwtDecode(token), [token]);

  const [formData, setFormData] = useState({
    YourName: userDetail.user.customerName,
    yourAccount: userDetail.user.AccountNumber,
    yourAmount: userDetail.user.initialBalance,
    toAccount: '',
    ifscCode: '',
    sendAmount: '',
    Description: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [showOTPModal, setShowOTPModal] = useState(false);
  const [otp, setOtp] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Step 1: Request OTP generation and show OTP modal
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.toAccount || !formData.ifscCode || !formData.sendAmount) {
      setErrorMsg("Please fill in all required fields");
      return;
    }
    console.log(formData);
    try {
      const res = await axios.get("http://localhost:3000/user/getTotp", {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      // const res = await axios.get("http://localhost:3000/user/test", {
      // });
      console.log(res.data)
      if (res.data.success === true) {
        setShowOTPModal(true);
      } else {
        setErrorMsg("Failed to generate OTP. Please try again.");
      }
    } catch (error) {
      console.error("Error generating OTP:", error);
      setErrorMsg("Server error while generating OTP.");
    }
  };

  // Step 2: Submit OTP along with transfer details
  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const res = await axios.post("http://localhost:3000/user/moneyTransfer", 
        { ...formData, otp }, 
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        }
      );

      if (res.data.success === true) {
        setShowOTPModal(false);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);

        // Update user info/token after transfer
        const NewToken = res.data.newToken;
        const decoded = jwtDecode(NewToken);

        dispatch(userLogin({
          token: NewToken,
          user: decoded.user,
          isAuthenticated: true
        }));

        setFormData(prev => ({
          ...prev,
          yourAmount: decoded.user.initialBalance,
          sendAmount: '',
          toAccount: '',
          ifscCode: '',
          Description: ''
        }));

        setOtp('');
      } else {
        setErrorMsg("Transfer failed. Please check details and try again.");
      }
    } catch (err) {
      console.error("Transfer error:", err);
      if (err.response?.status === 400) {
        setErrorMsg("Invalid OTP or insufficient balance");
      } else {
        setErrorMsg("Something went wrong during transfer");
      }
    }
  };

  return (
    <>
      <UserNavbar />
      <div className="container mt-5 fade-in">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg border-0 rounded-4 p-4 transfer-card">
              <h4 className="text-center text-primary mb-4">Money Transfer</h4>
              {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
              <form onSubmit={handleSubmit}>
                {/* ... your form inputs remain unchanged ... */}

                <div className="mb-3">
                  <label className="form-label">Account Holder Name</label>
                  <input type="text" className="form-control" value={formData.YourName} readOnly />
                  <label className="form-label">Your Account Number</label>
                  <input type="text" className="form-control" value={formData.yourAccount} readOnly />
                </div>

                <div className="mb-3">
                  <label className="form-label">Your Amount</label>
                  <input type="number" className="form-control" value={formData.yourAmount} readOnly />
                </div>

                <hr />

                <div className="mb-3">
                  <label className="form-label">Recipient Account Number</label>
                  <input type="text" name="toAccount" className="form-control" value={formData.toAccount} onChange={handleChange} required />
                </div>

                <div className="mb-3">
                  <label className="form-label">Recipient IFSC Code</label>
                  <input type="text" name="ifscCode" className="form-control" value={formData.ifscCode} onChange={handleChange} required />
                </div>

                <div className="mb-4">
                  <label className="form-label">Amount to Send</label>
                  <input type="number" name="sendAmount" className="form-control" value={formData.sendAmount} onChange={handleChange} required />
                </div>

                <div className="mb-4">
                  <label className="form-label">Description</label>
                  <input type="text" name="Description" className="form-control" value={formData.Description} onChange={handleChange} required />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary btn-lg shadow-sm">
                    Send Now
                  </button>
                </div>

                {submitted && (
                  <div className="alert alert-success mt-3 text-center">
                    Transaction Submitted Successfully! 🚀
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* OTP Modal */}
      {showOTPModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-3">
              <div className="modal-header">
                <h5 className="modal-title">OTP Confirmation</h5>
                <button type="button" className="btn-close" onClick={() => setShowOTPModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleOTPSubmit}>
                  <label className="form-label">Enter OTP</label>
                  <input
                    type="text"
                    className="form-control mb-3"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                  />
                  <div className="d-grid">
                    <button type="submit" className="btn btn-success">Confirm Transfer</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Transfer;
