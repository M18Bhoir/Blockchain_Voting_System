import React, { useState } from "react";
import { ADMIN_WALLET, USER_WALLET } from "../../config"; // Import wallet addresses
import "./SignInPage.css";

function SignInPage({ onSignIn, onSignUpClick }) {
  const [role, setRole] = useState(null);
  const [walletAddress, setWalletAddress] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = () => {
    if (!walletAddress || !username || !password || (role === "user" && !email)) {
      alert("Please fill in all fields.");
      return;
    }

    // 🔹 Validate Wallet Address
    if (role === "admin" && walletAddress !== ADMIN_WALLET) {
      alert("Invalid wallet address for Admin.");
      return;
    }
    if (role === "user" && walletAddress !== USER_WALLET) {
      alert("Invalid wallet address for User.");
      return;
    }

    onSignIn(role, walletAddress, username, email, password);
  };

  return (
    <div className="signin-container">
      <h2>Sign In</h2>
      {!role ? (
        <>
          <button className="signin-button" onClick={() => setRole("user")}>
            Sign in as User
          </button>
          <button className="signin-button" onClick={() => setRole("admin")}>
            Sign in as Admin
          </button>
          <button className="signup-button-secondary" onClick={onSignUpClick}>
            Sign Up
          </button>
        </>
      ) : (
        <div className="signin-form">
          <h3>{role === "user" ? "User Login" : "Admin Login"}</h3>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          {role === "user" && (
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          )}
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
          <button className="signin-button" onClick={handleSignIn}>
            Login
          </button>
          <button className="back-button" onClick={() => setRole(null)}>
            Back
          </button>
        </div>
      )}
    </div>
  );
}

export default SignInPage;
