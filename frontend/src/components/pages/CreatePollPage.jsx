import React, { useState } from "react";
import { getContract } from "../../contracts/getContract";
import { VOTING_CONTRACT_ADDRESS, VOTING_ABI } from "../../config";
import "./CreatePollPage.css";

function CreatePollPage() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleAddOption = () => {
    setOptions([...options, ""]);
  };

  const handleCreatePoll = async () => {
    if (!question || options.some((o) => !o)) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const contract = getContract(VOTING_CONTRACT_ADDRESS, VOTING_ABI);
      const tx = await contract.createPoll(question, options);
      await tx.wait();
      alert("Poll created successfully!");
      setQuestion("");
      setOptions(["", ""]);
    } catch (error) {
      console.error("Error creating poll:", error);
      alert("Error creating poll. Please check the console for details.");
    }
  };

  return (
    <div className="create-poll-container">
      <h2>Create a New Poll</h2>
      <div className="create-poll-form">
        <input
          type="text"
          placeholder="Poll Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        {options.map((option, index) => (
          <input
            key={index}
            type="text"
            placeholder={`Option ${index + 1}`}
            value={option}
            onChange={(e) => handleOptionChange(index, e.target.value)}
          />
        ))}
        <button className="add-option-button" onClick={handleAddOption}>
          Add Option
        </button>
        <button className="create-poll-button" onClick={handleCreatePoll}>
          Create Poll
        </button>
      </div>
    </div>
  );
}

export default CreatePollPage;
