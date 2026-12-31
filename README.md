# Xubeon Testnet Demo

Existing testnet trading demo, continued 2026-12-31. Test funds only, no real money.

## What is here
- `index.html` — single-file frontend (intro, overview, trade, portfolio, faucet, referral, profile)
- `contracts/XubeonTestUSDC.sol` — testnet-only practice token with 10,000 tUSDC faucet, 24h cooldown, owner pause. Not audited.
- `config/testnet.json` — Base Sepolia config (chainId 84532). `contractAddress` stays null until deployment approval.
- `scripts/deploy.mjs` — deployment script, refuses non-testnet networks.
- `test/XubeonTestUSDC.test.mjs` — contract tests.

## Wallet integration
Profile page: Connect wallet switches/adds Base Sepolia, reads test ETH balance, and can sign a plain login message. No token approvals, no transactions from the UI. On-chain faucet claim activates after the contract address is set in config.

## Commands
- `npm install`
- `npm run compile`
- `npm test`
- `npm run lint`
- `npm run deploy:local` — local Hardhat deployment simulation
- `npm run deploy:base-sepolia` — only after explicit approval, with your own funded testnet deployer key in env

## Safety
Testnet only. Never share a seed phrase or private key. Tests are not a security audit.
