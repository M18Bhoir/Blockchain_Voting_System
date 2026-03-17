import React, { useEffect, useState } from "react";
import VotePage from "./VotePage";
import "./UserDashboard.css";

function UserDashboard() {
  const [activeTab, setActiveTab] = useState("vote");

  return (
    <div className="user-dashboard">
      <div className="sidebar">
        <h3>User Panel</h3>
        <ul>
          <li onClick={() => setActiveTab("vote")}>Vote</li>
          <li onClick={() => setActiveTab("results")}>Results</li>
        </ul>
      </div>

      <div className="main-content">
        {activeTab === "vote" && <VotePage />}
        {activeTab === "results" && <ResultsPage />}
      </div>
    </div>
  );
}

import ResultsPage from "./ResultsPage";

export default UserDashboard;
