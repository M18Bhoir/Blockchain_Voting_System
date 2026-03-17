
// AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";


function AdminDashboard() {
  const [activeSection, setActiveSection] = useState("dashboard");

  return (
    <div className="admin-dashboard">
      <div className="sidebar">
        <h3>Admin Panel</h3>
        <ul>
          <li onClick={() => setActiveSection("dashboard")}>Dashboard Overview</li>
          <li onClick={() => setActiveSection("candidateApproval")}>Candidate Approval</li>
          <li onClick={() => setActiveSection("addCandidate")}>Add Candidate</li>
          <li onClick={() => setActiveSection("electionManagement")}>Election Management</li>
          <li onClick={() => setActiveSection("results")}>Results</li>
          <li onClick={() => setActiveSection("logout")}>Logout</li>
        </ul>
      </div>

      <div className="main-content">
        {activeSection === "dashboard" && <DashboardOverview />}
        {activeSection === "candidateApproval" && <CandidateApproval />}
        {activeSection === "addCandidate" && <AddCandidate />}
        {activeSection === "electionManagement" && <ElectionManagement />}
        {activeSection === "results" && <Results />}
        {activeSection === "logout" && <Logout />}
      </div>
    </div>
  );
}

const DashboardOverview = () => {
  const [users, setUsers] = useState(0);
  const [candidates, setCandidates] = useState(0);
  const [votes, setVotes] = useState(0);

  useEffect(() => {
    const usersCount = Object.keys(localStorage).filter(key => key.startsWith("pendingUser-")).length;
    const approvedCandidates = JSON.parse(localStorage.getItem("approvedCandidates") || "[]");
    const voteData = JSON.parse(localStorage.getItem("voteData") || "[]");

    setUsers(usersCount);
    setCandidates(approvedCandidates.length);
    setVotes(voteData.reduce((total, c) => total + c.votes, 0));
  }, []);

  return (
    <div className="dashboard-section">
      <h3>Dashboard Overview</h3>
      <div className="stats-grid">
        <div className="stat-card">Total Users: <strong>{users}</strong></div>
        <div className="stat-card">Total Candidates: <strong>{candidates}</strong></div>
        <div className="stat-card">Total Votes Cast: <strong>{votes}</strong></div>
      </div>
    </div>
  );
};

const CandidateApproval = () => {
  const [pending, setPending] = useState([]);

  useEffect(() => {
    const allKeys = Object.keys(localStorage);
    const pendingUsers = allKeys
      .filter(key => key.startsWith("pendingUser-"))
      .map(key => {
        const data = JSON.parse(localStorage.getItem(key));
        return { ...data, key };
      })
      .filter(user => !user.approved);

    setPending(pendingUsers);
  }, []);

  const approve = (user) => {
    const updated = { ...user, approved: true };
    localStorage.setItem(user.key, JSON.stringify(updated));
    setPending(prev => prev.filter(u => u.key !== user.key));
    alert(`${user.name} has been approved.`);
  };

  return (
    <div className="dashboard-section">
      <h3>Candidate Approval</h3>
      {pending.length > 0 ? (
        pending.map(user => (
          <div key={user.key} className="candidate-card">
            <span>{user.name} (Voter ID: {user.voterId})</span>
            <p>Age: {user.age}</p>
            <button onClick={() => approve(user)}>Approve</button>
          </div>
        ))
      ) : (
        <p>No pending users for approval.</p>
      )}
    </div>
  );
};

const AddCandidate = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [candidate, setCandidate] = useState({ name: "", age: "", party: "", qualification: "" });
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("approvedCandidates") || "[]");
    setCandidates(data);
  }, []);

  const registerCandidate = () => {
    if (!candidate.name || !candidate.age || !candidate.party || !candidate.qualification) {
      alert("Please fill all fields");
      return;
    }

    const newC = { ...candidate, id: Date.now(), votes: 0 };
    const updatedList = [...candidates, newC];

    setCandidates(updatedList);
    setCandidate({ name: "", age: "", party: "", qualification: "" });
    setShowPopup(false);
    localStorage.setItem("approvedCandidates", JSON.stringify(updatedList));
    localStorage.setItem("voteData", JSON.stringify(updatedList));
    alert("Candidate registered successfully!");
  };

  const deleteCandidate = (id) => {
    const updated = candidates.filter(c => c.id !== id);
    if (window.confirm("Are you sure you want to delete this candidate?")) {
      setCandidates(updated);
      localStorage.setItem("approvedCandidates", JSON.stringify(updated));
      localStorage.setItem("voteData", JSON.stringify(updated));
    }
  };

  return (
    <div className="dashboard-section">
      <h3>Add Candidate</h3>
      <button onClick={() => setShowPopup(true)}>Add Candidate</button>

      {showPopup && (
        <div className="popup">
          <div className="popup-content">
            <h3>Register Candidate</h3>
            <input type="text" placeholder="Name" value={candidate.name} onChange={(e) => setCandidate({ ...candidate, name: e.target.value })} />
            <input type="number" placeholder="Age" value={candidate.age} onChange={(e) => setCandidate({ ...candidate, age: e.target.value })} />
            <input type="text" placeholder="Party Name" value={candidate.party} onChange={(e) => setCandidate({ ...candidate, party: e.target.value })} />
            <textarea placeholder="Qualification" value={candidate.qualification} onChange={(e) => setCandidate({ ...candidate, qualification: e.target.value })}></textarea>
            <button onClick={registerCandidate}>Register</button>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}

      {candidates.length > 0 && (
        <div className="registered-list">
          <h4>Registered Candidates</h4>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Party</th>
                <th>Qualification</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.age}</td>
                  <td>{c.party}</td>
                  <td>{c.qualification}</td>
                  <td><button onClick={() => deleteCandidate(c.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const ElectionManagement = () => {
  const [votingStatus, setVotingStatus] = useState(localStorage.getItem("electionStatus") || "stopped");

  const toggleVoting = (action) => {
    const status = action === "start" ? "live" : "stopped";
    setVotingStatus(status);
    localStorage.setItem("electionStatus", status);
    alert(`Voting ${status === "live" ? "started" : "stopped"} successfully!`);
  };

  return (
    <div className="dashboard-section">
      <h3>Election Management</h3>
      <button onClick={() => toggleVoting("start")}>Start Voting</button>
      <button onClick={() => toggleVoting("stop")}>Stop Voting</button>
      <p>Status: {votingStatus === "live" ? "Voting Live 🟢" : "Voting Stopped 🔴"}</p>
    </div>
  );
};

const Results = () => {
  const [results, setResults] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("voteData") || "[]");
    const voteHistory = JSON.parse(localStorage.getItem("voteHistory") || "[]");
    setResults(data);
    setHistory(voteHistory);
  }, []);

  const getVotersForCandidate = (name) =>
    history
      .filter((entry) => entry.candidateName === name)
      .map((entry) => ({
        voterId: entry.voterId,
        voterName: entry.name || "Unknown" // ✅ fixed here
      }));

  return (
    <div className="dashboard-section">
      <h3>Election Results</h3>
      {results.length === 0 ? (
        <p>No results available yet.</p>
      ) : (
        <table className="table-auto border border-gray-300 w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2">Candidate</th>
              <th className="px-4 py-2">Party</th>
              <th className="px-4 py-2">Votes</th>
              <th className="px-4 py-2">Voters (Voter ID & Name)</th>
            </tr>
          </thead>
          <tbody>
            {results.map((candidate) => (
              <tr key={candidate.id} className="border-t border-gray-300">
                <td className="px-4 py-2">{candidate.name}</td>
                <td className="px-4 py-2">{candidate.party}</td>
                <td className="px-4 py-2">{candidate.votes}</td>
                <td className="px-4 py-2">
                  {getVotersForCandidate(candidate.name).length > 0 ? (
                    <ul className="list-disc pl-5">
                      {getVotersForCandidate(candidate.name).map((voter, index) => (
                        <li key={index}>
                          {voter.voterId} - {voter.voterName}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span>No votes yet</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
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
