import Voting from "../../artifacts/contracts/Voting.sol/Voting.json";
import UserRegistration from "../../artifacts/contracts/UserRegistration.sol/UserRegistration.json";

export const ADMIN_WALLET = "0x997822BD1bdC70D898a85c228e62bdC1f7fcf277";
export const USER_WALLET = "0x56EEba536CDBFBacd24EdC26af5dfB057668dc06";

// Replace these with actual deployed addresses
// export const VOTING_CONTRACT_ADDRESS = "0xDfE61B616de2aB6cb2EBc8f4f8Bb39b45dDcF016";
// export const USER_REGISTRATION_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

export const VOTING_ABI = Voting.abi;
export const USER_ABI = UserRegistration.abi;
