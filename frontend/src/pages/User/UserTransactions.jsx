import React from "react";
import UserNavbar from "./UserNavbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../assets/css/userTransactions.css"; // We'll add animation here
import { useEffect,useState } from "react";
import axios from "axios";
// import { head } from "../../../../backend/routes/userRoute";
import { useDispatch,useSelector } from 'react-redux';
import { jwtDecode } from "jwt-decode";

const mockTransactions = [
  { id: 1, description: "Payment from John", credit: 200, debit: null },
  { id: 2, description: "Online Purchase", credit: null, debit: 50 },
  { id: 3, description: "Bank Transfer", credit: null, debit: 100 },
  { id: 4, description: "Refund", credit: 150, debit: null },
];
const UserTransactions = () => {
    const [Transactions,setTransactions]=useState([])
    const userData=useSelector(state=>state.userStore.token)
    const userDetails=jwtDecode(userData)
    useEffect(()=>{
        const fetchTransactions = async () => {
            try {
                const response = await axios.get("http://localhost:3000/user/userTransactions", {
                  withCredentials: true,
                  headers: {
                    Authorization: `Bearer ${userData}` // Ensure the token is correct
                  }
                });

              setTransactions(response.data.transactions);
            //   setTransactions(response.data);
            } catch (error) {
              console.error("Error fetching transactions:", error);
            }
          };
          fetchTransactions();
    },[])
  return (
    <>
      <UserNavbar />
      <div className="container mt-4 fade-in">
        <h2 className="mb-4 text-center">Transaction History</h2>
        <div className="card shadow-sm">
          <div className="card-body table-responsive">
            <div className="row">
              <div className="col-6">
                <div>
                <h4>AccountNumber:{userDetails.user.AccountNumber}</h4>
                <h5>Name:{userDetails.user.customerName}</h5>
            </div>
              </div>
              <div className="col-6">
                <div className="d-flex justify-content-end">
                  <h4>Balance:₹{userDetails.user.initialBalance}</h4>
                </div>
              </div>
            </div>
            <table className="table table-hover table-striped">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th className="text-center">Description</th>
                  <th>Credit</th>
                  <th>Debit</th>
                </tr>
              </thead>
              <tbody>
                {Transactions.map((tx, index) => (
                  <tr key={tx.id} className="table-row-animation">
                    <td>{tx.transactionId}</td>
                    <td className="text-center">{tx.description}</td>
                    <td className="text-success">
                      {tx.transactionType == "Credit" ? `₹${tx.Amount}` : ""}
                    </td>
                    <td className="text-danger">
                      {tx.transactionType == "Debit" ? `₹${tx.Amount}` : ""}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default UserTransactions;
