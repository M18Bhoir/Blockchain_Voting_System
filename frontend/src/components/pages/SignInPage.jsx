import React, { useState } from "react";
import NavBar from "../NavBar";
import { ADMIN_WALLET, USER_WALLET } from "../../config"; // Import wallet addresses
import "./SignInPage.css";

function SignInPage({ onSignIn, onSignUpClick, onGoBack }) {
  const [role, setRole] = useState(null);
  const [walletAddress, setWalletAddress] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = async () => {
    if (!walletAddress || !username || !password || (role === "user" && !email)) {
      alert("Please fill in all fields.");
      return;
    }

    // 🔹 Validate Wallet Address (Optional strict check if desired, but contract handles it)
    if (role === "admin" && walletAddress.toLowerCase() !== ADMIN_WALLET.toLowerCase()) {
      alert("Invalid wallet address for Admin.");
      return;
    }

    onSignIn(role, walletAddress, username, email, password);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <NavBar
        onBack={onGoBack}
        onNext={null}
        walletAddress={null}
        currentPage="Sign In"
      />
      <div className="max-w-md mx-auto mt-20">
        <h2 className="text-3xl font-bold text-center mb-8">Sign In</h2>
        <div className="signin-container">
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
      </div>
    </div>
  );
}

export default SignInPage;
