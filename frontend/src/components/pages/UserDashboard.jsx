import React, { useEffect, useState } from "react";
import NavBar from "../NavBar";
import VotePage from "./VotePage";
import ResultsPage from "./ResultsPage";
import "./UserDashboard.css";

function UserDashboard({ onGoBack, onLogout, wallet }) {
  const [activeTab, setActiveTab] = useState("vote");

  return (
    <>
      <NavBar
        onBack={onGoBack}
        walletAddress={wallet}
        currentPage="User Dashboard"
        onLogout={onLogout}
      />
      <div className="user-dashboard min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
        <div className="sidebar">
          <h3>User Panel</h3>
          <ul>
            <li onClick={() => setActiveTab("vote")}>Vote</li>
            <li onClick={() => setActiveTab("results")}>Results</li>
          </ul>
        </div>

        <div className="main-content flex-1 p-8">
          {activeTab === "vote" && <VotePage />}
          {activeTab === "results" && <ResultsPage />}
          <button
            onClick={onLogout}
            className="mt-8 bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg font-semibold transition duration-300"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default UserDashboard;
