import React, { useState, useEffect } from "react";
import { getContract } from "../../contracts/getContract";
import { VOTING_CONTRACT_ADDRESS, VOTING_ABI } from "../../config";
import "./VotePage.css";

function VotePage() {
  const [polls, setPolls] = useState([]);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const contract = getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
        const pollCount = await contract.getPollCount();
        const polls = [];
        for (let i = 0; i < pollCount; i++) {
          const poll = await contract.getPoll(i);
          polls.push({ id: i, ...poll });
        }
        setPolls(polls);
      } catch (error) {
        console.error("Error fetching polls:", error);
      }
    };
    fetchPolls();
  }, []);

  const handleVote = async () => {
    if (selectedPoll === null || selectedOption === null) {
      alert("Please select a poll and an option.");
      return;
    }

    try {
      const contract = getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
      const tx = await contract.vote(selectedPoll, selectedOption);
      await tx.wait();
      alert("Vote cast successfully!");
      setSelectedPoll(null);
      setSelectedOption(null);
    } catch (error) {
      console.error("Error casting vote:", error);
      alert("Error casting vote. Please check the console for details.");
    }
  };

  return (
    <div className="vote-container">
      <h2>Active Polls</h2>
      <div className="polls-list">
        {polls.map((poll) => (
          <div key={poll.id} className="poll-card">
            <h3>{poll.question}</h3>
            <div className="options-list">
              {poll.options.map((option, index) => (
                <div key={index} className="option">
                  <input
                    type="radio"
                    name={`poll-${poll.id}`}
                    onChange={() => {
                      setSelectedPoll(poll.id);
                      setSelectedOption(index);
                    }}
                  />
                  <label>{option}</label>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button className="vote-button" onClick={handleVote}>
        Cast Vote
      </button>
    </div>
  );
}

export default VotePage;
