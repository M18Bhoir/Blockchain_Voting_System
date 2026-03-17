import React, { useEffect, useState } from "react";
import "./UserDashboard.css";

const vote = (candidateId) => {
  const voteData = JSON.parse(localStorage.getItem("voteData") || "[]");
  const voteHistory = JSON.parse(localStorage.getItem("voteHistory") || "[]");
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const updatedVoteData = voteData.map(candidate =>
    candidate.id === candidateId
      ? { ...candidate, votes: candidate.votes + 1 }
      : candidate
  );

  const votedCandidate = voteData.find(c => c.id === candidateId);

  const newVote = {
    voterId: user.voterId,
    name: user.name,
    candidateName: votedCandidate.name,
    party: votedCandidate.party
  };

  localStorage.setItem("voteData", JSON.stringify(updatedVoteData));
  localStorage.setItem("voteHistory", JSON.stringify([...voteHistory, newVote]));

  alert("Your vote has been cast successfully!");
};

function UserDashboard() {
  const [activeTab, setActiveTab] = useState("candidateInfo");

  return (
    <div className="user-dashboard">
      <div className="sidebar">
        <h3>User Panel</h3>
        <ul>
          <li onClick={() => setActiveTab("candidateInfo")}>Candidate Info</li>
          <li onClick={() => setActiveTab("register")}>Register</li>
          <li onClick={() => setActiveTab("vote")}>Vote</li>
          <li onClick={() => setActiveTab("results")}>Results</li>
        </ul>
      </div>

      <div className="main-content">
        {activeTab === "candidateInfo" && <CandidateInfo />}
        {activeTab === "register" && <UserRegister />}
        {activeTab === "vote" && <Vote />}
        {activeTab === "results" && <Results />}
      </div>
    </div>
  );
}

const CandidateInfo = () => {
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("approvedCandidates") || "[]");
    setCandidates(data);
  }, []);

  return (
    <div className="dashboard-section">
      <h3>Candidate Information</h3>
      {candidates.length === 0 ? (
        <p>No candidates added yet.</p>
      ) : (
        <ul>
          {candidates.map((c) => (
            <li key={c.id}>
              <strong>{c.name}</strong> - {c.party}, Age: {c.age}, Qualification: {c.qualification}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const UserRegister = () => {
  const [form, setForm] = useState({ name: "", age: "", voterId: "" });
  const [pendingUsers, setPendingUsers] = useState([]);

  useEffect(() => {
    const keys = Object.keys(localStorage).filter(k => k.startsWith("pendingUser-"));
    const users = keys.map(k => ({ ...JSON.parse(localStorage.getItem(k)), key: k }));
    setPendingUsers(users);
  }, []);

  const handleRegister = () => {
    if (!form.name || !form.age || !form.voterId) {
      alert("Fill all fields!");
      return;
    }

    const key = `pendingUser-${Date.now()}`;
    const user = { ...form, approved: false };
    localStorage.setItem(key, JSON.stringify(user));
    setPendingUsers(prev => [...prev, { ...user, key }]);
    setForm({ name: "", age: "", voterId: "" });
  };

  const handleDelete = (key) => {
    localStorage.removeItem(key);
    setPendingUsers(prev => prev.filter(user => user.key !== key));
  };

  return (
    <div className="dashboard-section">
      <h3>Register for Elections</h3>
      <input type="text" placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
      <input type="number" placeholder="Age" value={form.age} onChange={e => setForm({ ...form, age: e.target.value })} />
      <input type="text" placeholder="Voter ID" value={form.voterId} onChange={e => setForm({ ...form, voterId: e.target.value })} />
      <button onClick={handleRegister}>Register</button>

      {pendingUsers.length > 0 && (
        <div className="registered-list">
          <h4>Registered Users</h4>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Voter ID</th>
                <th>Approved</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {pendingUsers.map(user => (
                <tr key={user.key}>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                  <td>{user.voterId}</td>
                  <td>{user.approved ? "✅" : "❌"}</td>
                  <td><button onClick={() => handleDelete(user.key)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const Vote = () => {
  const [voterId, setVoterId] = useState("");
  const [candidates, setCandidates] = useState([]);
  const [approved, setApproved] = useState(false);
  const [voted, setVoted] = useState(false);
  const [status, setStatus] = useState(localStorage.getItem("electionStatus") || "stopped");

  const checkUser = () => {
    const allKeys = Object.keys(localStorage).filter(k => k.startsWith("pendingUser-"));
    const user = allKeys
      .map(k => JSON.parse(localStorage.getItem(k)))
      .find(u => u.voterId === voterId && u.approved);

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
    }

    setApproved(!!user);

    const votedKey = `voted-${voterId}`;
    const hasVoted = localStorage.getItem(votedKey);
    setVoted(!!hasVoted);
  };

  const voteCandidate = (id) => {
    if (!approved || voted || status !== "live") return;

    const voteData = JSON.parse(localStorage.getItem("voteData") || "[]");
    const updated = voteData.map(c => c.id === id ? { ...c, votes: c.votes + 1 } : c);

    const user = JSON.parse(localStorage.getItem("currentUser"));
    const voteHistory = JSON.parse(localStorage.getItem("voteHistory") || "[]");

    const votedCandidate = voteData.find(c => c.id === id);

    const newVote = {
      voterId: user.voterId,
      name: user.name,
      candidateName: votedCandidate.name,
      party: votedCandidate.party
    };

    localStorage.setItem("voteData", JSON.stringify(updated));
    localStorage.setItem(`voted-${voterId}`, "true");
    localStorage.setItem("voteHistory", JSON.stringify([...voteHistory, newVote]));
    setVoted(true);
    alert("Vote cast successfully!");
  };

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("approvedCandidates") || "[]");
    setCandidates(data);
  }, [voted]);

  return (
    <div className="dashboard-section">
      <h3>Vote for Candidate</h3>
      <input type="text" placeholder="Enter Voter ID" value={voterId} onChange={e => setVoterId(e.target.value)} />
      <button onClick={checkUser}>Verify</button>

      <p>Status: {status === "live" ? "Voting is Live 🟢" : "Voting is Stopped 🔴"}</p>

      {approved && !voted && status === "live" && (
        <div className="vote-list">
          {candidates.map(c => (
            <div key={c.id} className="candidate-box">
              <strong>{c.name}</strong> ({c.party})
              <button onClick={() => voteCandidate(c.id)}>Vote</button>
            </div>
          ))}
        </div>
      )}

      {approved && voted && <p>You have already voted. ✅</p>}
      {!approved && <p>Please wait for approval.</p>}
    </div>
  );
};

const Results = () => {
  const [status, setStatus] = useState(localStorage.getItem("electionStatus") || "stopped");
  const [results, setResults] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (status === "stopped") {
      const voteData = JSON.parse(localStorage.getItem("voteData") || "[]");
      const voteHistory = JSON.parse(localStorage.getItem("voteHistory") || "[]");

      voteData.sort((a, b) => b.votes - a.votes);
      setResults(voteData);
      setHistory(voteHistory);
    }
  }, [status]);

  return (
    <div className="dashboard-section">
      <h3>Results</h3>

      {status === "live" ? (
        <p>Results will be declared once voting is stopped.</p>
      ) : (
        <>
          <h4>📊 Vote Count</h4>
          <table>
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Party</th>
                <th>Votes</th>
              </tr>
            </thead>
            <tbody>
              {results.map(c => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>{c.party}</td>
                  <td>{c.votes}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* <h4 style={{ marginTop: "2rem" }}>🧾 Vote History</h4>
          {history.length === 0 ? (
            <p>No voting history available.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Voter Name</th>
                  <th>Voter ID</th>
                  <th>Voted For</th>
                  <th>Party</th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry, index) => (
                  <tr key={index}>
                    <td>{entry.name || "Unknown"}</td>
                    <td>{entry.voterId}</td>
                    <td>{entry.candidateName}</td>
                    <td>{entry.party}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )} */}
        </>
      )}
    </div>
  );
};

export default UserDashboard;
