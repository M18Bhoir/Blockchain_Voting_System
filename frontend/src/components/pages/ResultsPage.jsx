import React, { useState, useEffect } from "react";
import { getContract } from "../../contracts/getContract";
import { VOTING_CONTRACT_ADDRESS, VOTING_ABI } from "../../config";
import "./ResultsPage.css";

function ResultsPage() {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const contract = getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
        const pollCount = await contract.getPollCount();
        const polls = [];
        for (let i = 0; i < pollCount; i++) {
          const poll = await contract.getPoll(i);
          const results = await contract.getPollResults(i);
          polls.push({ id: i, ...poll, results });
        }
        setPolls(polls);
      } catch (error) {
        console.error("Error fetching polls:", error);
      }
    };
    fetchPolls();
  }, []);

  return (
    <div className="results-container">
      <h2>Poll Results</h2>
      <div className="polls-list">
        {polls.map((poll) => (
          <div key={poll.id} className="poll-card">
            <h3>{poll.question}</h3>
            <div className="results-list">
              {poll.options.map((option, index) => (
                <div key={index} className="result-item">
                  <span className="option-name">{option}</span>
                  <span className="vote-count">{poll.results[index].toString()}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ResultsPage;
