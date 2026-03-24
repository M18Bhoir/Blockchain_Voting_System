---
description: how to run the blockchain voting system locally
---

This guide outlines the steps to set up and run the Blockchain Voting System in your local environment.

## 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MetaMask Extension** installed in your browser.

## 2. Install Dependencies
Install the required packages for both the smart contracts and the frontend:

```powershell
# In the project root
npm install

# In the frontend directory
cd frontend
npm install
cd ..
```

## 3. Start Local Blockchain
Start a local Hardhat node to simulate the Ethereum network:

```powershell
npx hardhat node
```
> [!IMPORTANT]
> Keep this terminal running. It provides accounts with 10000 ETH each for testing.

## 4. Deploy Smart Contracts
Open a **new terminal** and deploy the contracts to your local node:

```powershell
npx hardhat run scripts/deploy.js --network localhost
```
Take note of the addresses printed in the console:
- `UserRegistration deployed at: 0x...`
- `Voting deployed at: 0x...`

## 5. Configure Frontend
Update `frontend/src/config.js` with the addresses acquired in the previous step:

```javascript
// frontend/src/config.js
export const VOTING_CONTRACT_ADDRESS = "YOUR_VOTING_ADDRESS";
export const USER_REGISTRATION_ADDRESS = "YOUR_USER_REGISTRATION_ADDRESS";
```

## 6. Set Up MetaMask
1. Open MetaMask and add a **Custom RPC Network**:
   - **Network Name**: Hardhat Localhost
   - **RPC URL**: http://127.0.0.1:8545
   - **Chain ID**: 31337
   - **Currency Symbol**: ETH
2. **Import Accounts**: Import at least two accounts from the Hardhat node output using their private keys (the first account is typically the Admin).

## 7. Run the Frontend
Navigate to the frontend directory and start the development server:

```powershell
cd frontend
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## 8. Usage Instructions
1. **Connect Wallet**: Click "Connect Wallet" on the landing page.
2. **Admin Setup**: Use the first Hardhat account (Admin) to sign in. In the Admin Dashboard, you can start the voting session.
3. **User Registration**: Use a different account to "Sign Up".
4. **Approve User**: Switch back to Admin to approve the new user in the "Voter Approval" section.
5. **Vote**: Switch back to the user account to cast a vote in active polls.
