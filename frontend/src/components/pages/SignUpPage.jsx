import React, { useState } from "react";
import { getContract } from "../../contracts/getContract";
import { USER_REGISTRATION_ADDRESS, USER_ABI } from "../../config";
import "./SignUpPage.css";

function SignUpPage({ onSignUp }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [walletAddress, setWalletAddress] = useState("");

  const handleSignUp = async () => {
    if (!username || !email || !password || !walletAddress) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const contract = getContract(USER_REGISTRATION_ADDRESS, USER_ABI);
      const tx = await contract.registerUser(username, email, password, walletAddress);
      await tx.wait();
      onSignUp("user", walletAddress, username, email, password);
    } catch (error) {
      console.error("Error registering user:", error);
      alert("Error registering user. Please check the console for details.");
    }
  };

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <div className="signup-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Wallet Address"
          value={walletAddress}
          onChange={(e) => setWalletAddress(e.target.value)}
        />
        <button className="signup-button" onClick={handleSignUp}>
          Sign Up
        </button>
      </div>
    </div>
  );
}

export default SignUpPage;
