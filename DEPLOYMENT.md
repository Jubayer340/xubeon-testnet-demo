# Testnet Deployment Preparation

Status: PREPARED, NOT DEPLOYED. Actual deployment needs explicit approval.

## Verified locally
- Contract compiles with Solidity 0.8.24 (Hardhat).
- 5 contract tests pass (metadata, faucet + cooldown, transfer guards, allowance, pause).
- Local Hardhat deployment simulation succeeded.

## To deploy to Base Sepolia (after approval)
1. Fund a fresh deployer wallet with Base Sepolia ETH from an official faucet.
2. In your own shell: `export DEPLOYER_PRIVATE_KEY=...` (never commit, never share).
3. `npm run deploy:base-sepolia`
4. Put the printed address into `config/testnet.json` as `contractAddress`.
5. Verify the contract on https://sepolia.basescan.org
6. Enable the on-chain faucet claim in the UI and re-test at 390px and 1440px.

## Not done
- No mainnet configuration exists in hardhat.config.js.
- No site redeploy of the updated index.html yet; that also needs approval.
