import hre from "hardhat";

/**
 * Testnet deployment preparation.
 * Local:  npm run deploy:local
 * Base Sepolia: set DEPLOYER_PRIVATE_KEY in your own shell env (never commit it),
 * fund the deployer with Base Sepolia ETH from an official faucet, then
 * npm run deploy:base-sepolia  (only after explicit approval)
 */
const network = hre.network.name;
if (network !== "hardhat" && network !== "baseSepolia") {
  throw new Error(`Refusing to deploy to ${network}. Testnet only.`);
}
const factory = await hre.ethers.getContractFactory("XubeonTestUSDC");
const token = await factory.deploy();
await token.waitForDeployment();
console.log("Network:", network);
console.log("XubeonTestUSDC deployed to:", await token.getAddress());
console.log("Next: put this address in config/testnet.json contractAddress, then verify on the explorer.");
