require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config(); // Load environment variables

module.exports = {
  solidity: "0.8.28", // Match Solidity version from your contracts
  paths: {
    cache: "./cache_hardhat",
  },
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts: [
        process.env.ADMIN_PRIVATE_KEY,
        process.env.USER_PRIVATE_KEY,
      ].filter(Boolean), // Ensure keys are not undefined
    },
    ganache: {
      url: process.env.RPC_URL || "http://127.0.0.1:7545",
      accounts: [
        process.env.ADMIN_PRIVATE_KEY,
        process.env.USER_PRIVATE_KEY,
      ].filter(Boolean),
    },
  },
};
