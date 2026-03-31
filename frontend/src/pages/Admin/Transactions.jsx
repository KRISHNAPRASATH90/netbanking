import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Dashboard from './Dashboard';
import axios from 'axios';

const Transactions = () => {
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [FormData, setFormData] = useState({});
  const [accountHolders, setAccountHolders] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  // Fetch account holders from backend
  useEffect(() => {
    axios.get("http://localhost:3000/admin/viewaccountHolders")
      .then(res => {
        const valid = res.data.data.filter(h => h.AccountNumber && h.customerName);
        setAccountHolders(valid);
      })
      .catch(err => console.log(err));
  }, []);

  // Toggle Deposit
  const handleDepositToggle = () => {
    setShowDeposit(!showDeposit);
    setShowWithdraw(false);
    setFormData((prev) => ({ ...prev, type: 'deposit' }));
    setSuggestions([]);
  };

  // Toggle Withdraw
  const handleWithdrawToggle = () => {
    setShowWithdraw(!showWithdraw);
    setShowDeposit(false);
    setFormData((prev) => ({ ...prev, type: 'withdraw' }));
    setSuggestions([]);
  };

  // Submit form
  const handleSubmit = async(e) => {
    e.preventDefault();
    await axios.post("http://localhost:3000/admin/BankDeposit", FormData);
    alert("Transaction Submitted!");

    e.target.reset();
    setFormData({});
    setSuggestions([]);
  };

  // When a user types in a field
  const formHandle = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'account') {
      const matches = accountHolders.filter(holder =>
        holder.AccountNumber?.toString().startsWith(value)
      );
      setSuggestions(matches);

      const exactMatch = accountHolders.find(holder =>
        holder.AccountNumber?.toString() === value
      );

      if (exactMatch) {
        setFormData(prev => ({ ...prev, name: exactMatch.customerName }));
      } else {
        setFormData(prev => ({ ...prev, name: '' }));
      }
    }
  };

  // When user clicks on a suggested account
  const handleSuggestionClick = (holder) => {
    setFormData(prev => ({
      ...prev,
      account: holder.AccountNumber,
      name: holder.customerName
    }));
    setSuggestions([]);
  };

  // Form UI for deposit/withdraw
  const renderForm = (type) => (
    <form onSubmit={handleSubmit} className="mt-3 border p-4 rounded bg-light shadow-sm animate__animated animate__fadeIn">
      <div className="mb-3">
        <label className="form-label">Date</label>
        <input
          type="date"
          name="date"
          className="form-control"
          onChange={formHandle}
          required
        />
      </div>

      {/* Account Number with Suggestions */}
      <div className="mb-3 position-relative">
        <label className="form-label">Account Number</label>
        <input
          type="text"
          className="form-control"
          name="account"
          onChange={formHandle}
          value={FormData.account || ''}
          placeholder="1234567890"
          autoComplete="off"
          required
        />
        {suggestions.length > 0 && (
          <ul className="list-group position-absolute w-100 z-3" style={{ maxHeight: "150px", overflowY: "auto" }}>
            {suggestions.map((holder, index) => (
              <li
                key={index}
                className="list-group-item list-group-item-action"
                style={{ cursor: 'pointer' }}
                onClick={() => handleSuggestionClick(holder)}
              >
                {holder.AccountNumber} - {holder.customerName}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Account Holder Name (Autofill + Readonly) */}
      <div className="mb-3">
        <label className="form-label">Account Holder Name</label>
        <input
          type="text"
          className="form-control"
          name="name"
          value={FormData.name || ''}
          readOnly
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Amount</label>
        <input
          type="number"
          className="form-control"
          name="amount"
          onChange={formHandle}
          placeholder="1000"
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Purpose</label>
        <input
          type="text"
          className="form-control"
          name="purpose"
          onChange={formHandle}
          placeholder="e.g., Bill Payment"
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Transaction Method</label>
        <select
          className="form-select"
          onChange={formHandle}
          name="method"
          value={FormData.method || ''}
          required
        >
          <option value="" disabled>Select method</option>
          <option value="passbook">Passbook</option>
          <option value="cheque">Cheque</option>
          <option value="green-channel">Green Channel</option>
        </select>
      </div>

      <button type="submit" className={`btn btn-${type === 'deposit' ? 'success' : 'danger'}`}>
        Submit {type.charAt(0).toUpperCase() + type.slice(1)}
      </button>
    </form>
  );
  console.log(FormData)
  return (
    <div style={{ display: "grid", gridTemplateColumns: "21% 79%" }}>
      <Dashboard />
      <div>
        <h2 className="text-center mb-4">Banking Transactions</h2>
        <div className="d-flex justify-content-center gap-3 mb-4">
          <button className="btn btn-success" onClick={handleDepositToggle}>
            Deposit
          </button>
          <button className="btn btn-danger" onClick={handleWithdrawToggle}>
            Withdraw
          </button>
        </div>

        {/* Render form based on toggle */}
        {showDeposit && renderForm('deposit')}
        {showWithdraw && renderForm('withdraw')}
      </div>
    </div>
  );
};

export default Transactions;
