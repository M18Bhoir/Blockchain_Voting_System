import { ethers } from "ethers";
import VotingABI from "../contracts/VotingContractABI";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

export const getContract = async () => {
  console.log("Getting contract with address:", CONTRACT_ADDRESS); // Debugging

  if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === "undefined") {
    throw new Error("Contract address is not set. Check .env file.");
  }

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner(); // ✅ Await the signer properly
  return new ethers.Contract(CONTRACT_ADDRESS, VotingABI, signer);
};

