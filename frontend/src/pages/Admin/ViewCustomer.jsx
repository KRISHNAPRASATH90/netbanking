import { useEffect, useState } from "react";
import Dashboard from "./Dashboard";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";

const ViewCustomer = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/admin/viewCustomers", {
          withCredentials: true
        });
        console.log(res.data.data);
        setCustomers(res.data.data);
      } catch (error) {
        console.error("Error fetching customers:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "21% 79%" }}>
      <Dashboard />
      <div className="p-4">
        <h2 className="text-center mb-4">View Customers</h2>
        <div className="table-responsive">
          <table className="table table-bordered table-hover table-striped text-center align-middle">
            <thead className="table-dark">
              <tr>
                <th>Account Number</th>
                <th>Holder Name</th>
                <th>Email</th>
                <th>Phone Number</th>
                <th>Address</th>
                <th>Date of Birth</th>
                <th>Balance</th>
                <th>Opening Date</th>
                {/* <th>Support</th> */}
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan={9}>No data found</td>
                </tr>
              ) : (
                customers.map((item, index) => (
                  <tr key={index}>
                    <td>{item.AccountNumber}</td>
                    <td>{item.customerName}</td>
                    <td>{item.email}</td>
                    <td>{item.phoneNumber}</td>
                    <td>{item.address}</td>
                    <td>{new Date(item.DateOfBirth).toLocaleDateString("en-CA")}</td>
                    <td>{item.initialBalance}</td>
                    <td>{new Date(item.Openingdate).toLocaleDateString("en-CA")}</td>
                    {/* <td><button className="btn btn-sm btn-info">Support</button></td> */}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewCustomer;
