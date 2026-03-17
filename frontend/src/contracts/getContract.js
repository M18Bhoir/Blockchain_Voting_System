import { BrowserProvider, Contract } from "ethers";
import VotingABI from "../contracts/VotingContractABI.js"; // Ensure ABI file exists

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

export const getContract = async () => {
  if (!window.ethereum) {
    console.error("MetaMask is not installed!");
    alert("Please install MetaMask to connect with the blockchain.");
    return null;
  }

  if (!CONTRACT_ADDRESS) {
    console.error("Contract address is missing in the environment variables.");
    alert("Smart contract address is not set. Check your .env file.");
    return null;
  }

  try {
    const provider = new BrowserProvider(window.ethereum); // ✅ Correct usage for ethers v6
    await window.ethereum.request({ method: "eth_requestAccounts" }); // Request wallet connection
    const signer = await provider.getSigner(); // Get user wallet signer
    return new Contract(CONTRACT_ADDRESS, VotingABI, signer);
  } catch (error) {
    console.error("Error connecting to the smart contract:", error);
    alert("Failed to connect to the contract. Check console for details.");
    return null;
  }
};