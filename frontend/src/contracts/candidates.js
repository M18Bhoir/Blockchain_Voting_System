// Simulate a backend database
export let candidates = [
    { id: 1, name: "Amit Kumar", party: "Party A", votes: 0 },
    { id: 2, name: "Sneha Gupta", party: "Party B", votes: 0 },
    { id: 3, name: "Ravi Shah", party: "Party C", votes: 0 },
  ];
  
  // Simulate registered voters
  export let registeredUsers = [];
  
  // Helper methods
  export const registerUser = (username) => {
    if (!registeredUsers.includes(username)) {
      registeredUsers.push(username);
      return true;
    }
    return false;
  };
  
  export const castVote = (username, candidateId) => {
    const hasVoted = registeredUsers.find((u) => u === username && u.voted);
    if (hasVoted) return false;
  
    const candidate = candidates.find((c) => c.id === candidateId);
    if (candidate) {
      candidate.votes += 1;
      // mark as voted
      const index = registeredUsers.indexOf(username);
      registeredUsers[index] = { name: username, voted: true };
      return true;
    }
    return false;
  };
  