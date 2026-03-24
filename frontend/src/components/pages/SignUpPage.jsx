import React, { useState } from "react";
import NavBar from "../NavBar";
import { getContract } from "../../contracts/getContract";
import { USER_REGISTRATION_ADDRESS, USER_ABI } from "../../config";
import "./SignUpPage.css";

function SignUpPage({ onSignUp, onGoBack }) {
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
      const contract = await getContract(USER_REGISTRATION_ADDRESS, USER_ABI);
      if (!contract) return;
      
      const tx = await contract.registerVoter(
        username,
        email,
        password
      );
      await tx.wait();
      onSignUp("user", walletAddress, username, email, password);
    } catch (error) {
      console.error("Error registering user:", error);
      alert("Error registering user. Please check the console for details.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <NavBar
        onBack={onGoBack}
        onNext={null}
        walletAddress={null}
        currentPage="Sign Up"
      />
      <div className="max-w-md mx-auto mt-20">
        <h2 className="text-3xl font-bold text-center mb-8">Sign Up</h2>
        <div className="signup-container">
          <div className="signup-form">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 mb-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-blue-400"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 mb-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-blue-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 mb-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-blue-400"
            />
            <input
              type="text"
              placeholder="Enter Wallet Address"
              value={walletAddress}
              onChange={(e) => setWalletAddress(e.target.value)}
              className="w-full p-3 mb-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:border-blue-400"
            />
            <button className="signup-button w-full" onClick={handleSignUp}>
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignUpPage;
