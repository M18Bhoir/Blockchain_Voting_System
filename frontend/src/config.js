import Voting from "../../artifacts/contracts/Voting.sol/Voting.json";
import UserRegistration from "../../artifacts/contracts/UserRegistration.sol/UserRegistration.json";

// Hardcoded for demonstration/testing as per user environment
export const ADMIN_WALLET = "0x997822BD1bdC70D898a85c228e62bdC1f7fcf277";
export const USER_WALLET = "0x6c9e2764161Df8e5CA8497a4cdb869b78879ee57";

// Deploy addresses from local environment or hardcoded
export const VOTING_CONTRACT_ADDRESS = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";
export const USER_REGISTRATION_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const VOTING_ABI = Voting.abi;
export const USER_ABI = UserRegistration.abi;
