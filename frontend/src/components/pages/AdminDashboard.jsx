// AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import CreatePollPage from "./CreatePollPage";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="admin-dashboard">
      <div className="sidebar">
        <h3>Admin Panel</h3>
        <ul>
          <li onClick={() => setActiveSection("dashboard")}>
            Dashboard Overview
          </li>
          <li onClick={() => setActiveSection("createPoll")}>Create Poll</li>
          <li onClick={() => setActiveSection("candidateApproval")}>
            Candidate Approval
          </li>
          <li onClick={() => setActiveSection("addCandidate")}>
            Add Candidate
          </li>
          <li onClick={() => setActiveSection("electionManagement")}>
            Election Management
          </li>
          <li onClick={() => setActiveSection("results")}>Results</li>
          <li onClick={() => setActiveSection("logout")}>Logout</li>
        </ul>
      </div>

      <div className="main-content">
        {activeSection === "results" && <ResultsPage />}
        {activeSection === "logout" && <Logout />}
      </div>
    </div>
  );
}

const Logout = () => (
  <div className="dashboard-section">
    <h3>Logout</h3>
    <p>You have been logged out.</p>
  </div>
);

export default AdminDashboard;
