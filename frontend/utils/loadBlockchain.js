import Web3 from "web3";
import VotingABI from "../src/contracts/VotingContractABI"; // Ensure the correct path

const CONTRACT_ADDRESS = "0xDfE61B616de2aB6cb2EBc8f4f8Bb39b45dDcF016"; // ✅ Ensure correct address

const loadBlockchainData = async () => {
  try {
    if (!window.ethereum) {
      alert("MetaMask is not installed. Please install it.");
      return null;
    }

    await window.ethereum.request({ method: "eth_requestAccounts" });

    const web3 = new Web3(window.ethereum);
    const accounts = await web3.eth.getAccounts();
    console.log("✅ Connected Accounts:", accounts); // Debugging

    if (accounts.length === 0) {
      alert("No authorized account found. Please log in to MetaMask.");
      return null;
    }

    const networkId = await web3.eth.net.getId();
    console.log("✅ Network ID:", networkId); // Debugging

    if (networkId !== 11155111) {
      alert("Please switch to the Sepolia network in MetaMask.");
      return null;
    }

    console.log("✅ Creating contract instance...");
    const contract = new web3.eth.Contract(VotingABI, CONTRACT_ADDRESS);
    
    if (!contract) {
      console.error("❌ Contract instance is NULL!");
      return null;
    }

    console.log("✅ Contract Loaded:", contract);
    return contract;
  } catch (error) {
    console.error("❌ Error loading blockchain data:", error);
    return null;
  }
};

export default loadBlockchainData;
