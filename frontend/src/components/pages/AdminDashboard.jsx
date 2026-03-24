import React, { useState, useEffect } from "react";
import NavBar from "../NavBar";
import { getContract } from "../../contracts/getContract";
import { 
  VOTING_CONTRACT_ADDRESS, VOTING_ABI, 
  USER_REGISTRATION_ADDRESS, USER_ABI 
} from "../../config";
import "./AdminDashboard.css";

function AdminDashboard({ wallet, onLogout, onGoBack }) {
  const [voters, setVoters] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [activeTab, setActiveTab] = useState("voters");
  const [votingStarted, setVotingStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const votingContract = await getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
      const userContract = await getContract(USER_REGISTRATION_ADDRESS, USER_ABI);

      if (activeTab === "voters") {
        // Since we don't have a direct "getAllVoters" in the simple contract, 
        // this is a placeholder or would require a more complex fetch if the contract supported iteration.
        // For now, let's assume we can only approve by address if we know them, 
        // OR we can add a simple list if we modify the contract.
        // Given the contract has 'voters' mapping, we'll implement what we can.
      }

      const isStarted = await votingContract.votingStarted();
      setVotingStarted(isStarted);

      const allCandidates = await votingContract.getAllCandidates();
      setCandidates(allCandidates);
    } catch (error) {
      console.error("Error fetching admin data:", error);
    }
    setLoading(false);
  };

  const handleApproveVoter = async (voterAddress) => {
    try {
      const contract = await getContract(USER_REGISTRATION_ADDRESS, USER_ABI);
      const tx = await contract.approveVoter(voterAddress);
      await tx.wait();
      alert("Voter approved!");
      fetchData();
    } catch (error) {
      console.error("Error approving voter:", error);
    }
  };

  const handleApproveCandidate = async (id) => {
    try {
      const contract = await getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
      const tx = await contract.approveCandidate(id);
      await tx.wait();
      alert("Candidate approved!");
      fetchData();
    } catch (error) {
      console.error("Error approving candidate:", error);
    }
  };

  const toggleVoting = async () => {
    try {
      const contract = await getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
      const tx = votingStarted ? await contract.stopVoting() : await contract.startVoting();
      await tx.wait();
      setVotingStarted(!votingStarted);
      alert(`Voting ${votingStarted ? "stopped" : "started"}!`);
    } catch (error) {
      console.error("Error toggling voting:", error);
    }
  };

  return (
    <div className="admin-dashboard min-h-screen flex flex-col">
      <NavBar 
        onBack={onGoBack} 
        walletAddress={wallet} 
        currentPage="Admin Panel"
        onLogout={onLogout}
      />
      
      <div className="flex flex-1">
        <aside className="sidebar w-64 bg-slate-800 text-white p-6">
          <h3 className="text-xl font-bold mb-8 text-blue-400">Admin Controls</h3>
          <ul className="space-y-4">
            <li 
              className={`cursor-pointer p-3 rounded-lg transition ${activeTab === "voters" ? "bg-blue-600" : "hover:bg-slate-700"}`}
              onClick={() => setActiveTab("voters")}
            >
              Voter Approval
            </li>
            <li 
              className={`cursor-pointer p-3 rounded-lg transition ${activeTab === "candidates" ? "bg-blue-600" : "hover:bg-slate-700"}`}
              onClick={() => setActiveTab("candidates")}
            >
              Manage Candidates
            </li>
            <li 
              className={`cursor-pointer p-3 rounded-lg transition ${activeTab === "settings" ? "bg-blue-600" : "hover:bg-slate-700"}`}
              onClick={() => setActiveTab("settings")}
            >
              Election Settings
            </li>
          </ul>
        </aside>

        <main className="main-content flex-1 p-8 bg-slate-100">
          <header className="mb-8 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-slate-800 capitalize">{activeTab}</h1>
            <button 
              onClick={toggleVoting}
              className={`px-6 py-2 rounded-lg font-bold text-white transition ${votingStarted ? "bg-red-500 hover:bg-red-600" : "bg-green-500 hover:bg-green-600"}`}
            >
              {votingStarted ? "Stop Voting" : "Start Voting"}
            </button>
          </header>

          <div className="dashboard-section bg-white rounded-xl shadow-md p-6">
            {activeTab === "voters" && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Pending Voter Approvals</h2>
                <div className="overflow-x-auto">
                   <table className="w-full text-left">
                     <thead>
                       <tr className="border-b">
                         <th className="py-3 px-4">Address</th>
                         <th className="py-3 px-4">Action</th>
                       </tr>
                     </thead>
                     <tbody>
                       {/* This would be populated by a list of registered voters */}
                       <tr className="border-b">
                         <td className="py-3 px-4 italic text-slate-500">Feature requires 'voters' list in contract...</td>
                         <td className="py-3 px-4">
                            <input 
                              type="text" 
                              placeholder="Enter Address" 
                              className="border p-1 mr-2 rounded"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleApproveVoter(e.target.value);
                              }}
                            />
                         </td>
                       </tr>
                     </tbody>
                   </table>
                </div>
              </div>
            )}

            {activeTab === "candidates" && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Active Candidates</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {candidates.map((c) => (
                    <div key={c.id.toString()} className="candidate-card p-4 border rounded-xl bg-slate-50">
                      <h4 className="font-bold text-lg">{c.name}</h4>
                      <p className="text-sm text-slate-600">{c.party}</p>
                      <div className="mt-4 flex justify-between items-center">
                        <span className={`text-xs px-2 py-1 rounded ${c.isApproved ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                          {c.isApproved ? "Approved" : "Pending"}
                        </span>
                        {!c.isApproved && (
                          <button 
                            onClick={() => handleApproveCandidate(c.id)}
                            className="text-xs bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="text-center py-10">
                <p className="text-slate-600 mb-4">Election status: <strong>{votingStarted ? "Active" : "Inactive"}</strong></p>
                <div className="flex justify-center space-x-4">
                  <button className="bg-slate-200 text-slate-700 px-6 py-2 rounded-lg hover:bg-slate-300">Reset Election</button>
                  <button className="bg-slate-800 text-white px-6 py-2 rounded-lg hover:bg-slate-900">Change Admin</button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
