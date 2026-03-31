import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Navbar';

function Index() {
  return (
    <div>
        <Navbar />
      <div className="container mt-5">
        <h2 className="mb-4 text-center">Welcome to SecureBank</h2>
        <div className="card shadow">
          <div className="card-body">
            <h4 className="card-title">Secure Banking Features</h4>
            <p className="card-text">
              Our banking platform uses state-of-the-art security features to protect your data and finances. Login is secured with multi-layered authentication:
            </p>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <strong>OTP (One-Time Password):</strong> Generated on login attempt.
              </li>
              <li className="list-group-item">
                <strong>Split OTP Delivery:</strong> First 5 characters are sent to your registered <strong>email</strong>, and the last 5 characters to your <strong>phone via SMS</strong>.
              </li>
              <li className="list-group-item">
                <strong>Physical Security Key:</strong> Support for devices like <em>YubiKey</em> to verify your identity.
              </li>
              <li className="list-group-item">
                <strong>Multi-Factor Authentication:</strong> Combines knowledge (password), possession (OTP), and inherence (optional biometrics).
              </li>
            </ul>
            <p className="mt-3">
              Your security is our priority. Always ensure your contact details are up to date to receive your OTP codes securely.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Index;
