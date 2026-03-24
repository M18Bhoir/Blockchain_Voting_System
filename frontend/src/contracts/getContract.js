import { BrowserProvider, Contract } from "ethers";

export const getContract = async (address, abi) => {
  if (!window.ethereum) {
    console.error("MetaMask is not installed!");
    alert("Please install MetaMask to connect with the blockchain.");
    return null;
  }

  if (!address || !abi) {
    console.error("Contract address or ABI is missing.");
    return null;
  }

  try {
    const provider = new BrowserProvider(window.ethereum);
    await window.ethereum.request({ method: "eth_requestAccounts" });
    const signer = await provider.getSigner();
    return new Contract(address, abi, signer);
  } catch (error) {
    console.error("Error connecting to the smart contract:", error);
    return null;
  }
};