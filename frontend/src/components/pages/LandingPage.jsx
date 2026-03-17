import React from "react";
import "./LandingPage.css";

function LandingPage({ onConnect }) {
  return (
    <div className="landing-container">
      <h1>Blockchain Voting System</h1>
      <button className="connect-button" onClick={onConnect}>
        Connect to Wallet
      </button>
    </div>
  );
}

export default LandingPage;
