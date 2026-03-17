const hre = require("hardhat");

async function main() {
  console.log("🚀 Deploying contracts...");

  // 1. Deploy UserRegistration contract
  const UserRegistration = await hre.ethers.getContractFactory("UserRegistration");
  const userRegistration = await UserRegistration.deploy();
  await userRegistration.waitForDeployment();
  const userAddress = await userRegistration.getAddress();
  console.log(`✅ UserRegistration deployed at: ${userAddress}`);

  // 2. Deploy Voting contract with userAddress as constructor argument
  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(userAddress); // Pass the UserRegistration address here
  await voting.waitForDeployment();
  const votingAddress = await voting.getAddress();
  console.log(`✅ Voting deployed at: ${votingAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error during deployment:", error);
    process.exit(1);
  });
