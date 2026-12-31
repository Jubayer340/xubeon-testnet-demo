# Xubeon Testnet Demo — Final Walkthrough

Status: LOCAL DEMO MODE. Delivery report accepted 2026-12-31.
Do not deploy to Base Sepolia. Do not redeploy the website. Test funds only.

## 1. Run locally
From the project folder:

```bash
cd ~/workspace/xubeon
python3 -m http.server 3200 --bind 127.0.0.1
```

Open: http://127.0.0.1:3200

Stop with Ctrl+C. No install needed for the frontend (single index.html).
For contract checks: `npm install`, then `npm run compile`, `npm test`, `npm run lint`.

## 2. Connect a wallet
1. Open the local URL. Tap Enter Xubeon (nothing auto-connects).
2. Go to Profile, scroll to Wallet safety.
3. Tap "Connect wallet (Base Sepolia)".
4. Approve the connection in MetaMask/Rabby. This only shares your address.
5. Your shortened address and test ETH balance appear.
6. Optional: "Sign login message" signs a plain text message. It cannot move funds or approve tokens.

If no wallet is installed, the page says so and the demo still works by browsing.

## 3. Base Sepolia network switching
On connect, the page asks the wallet to switch to chain 84532 (0x14a34).
If the network is missing, it asks the wallet to add Base Sepolia with RPC
https://sepolia.base.org and explorer https://sepolia.basescan.org.
Rejecting the switch cancels the connection message; nothing is signed.

## 4. Test USDC faucet interface
Faucet tab: claim adds 10,000 test USDC to the demo balance with a 24-hour
cooldown. This is the simulated in-page faucet. The on-chain faucet
(claimFaucet in XubeonTestUSDC) is compiled and tested but not deployed,
so no on-chain claim happens yet. The UI says this honestly.

## 5. Functional vs needs on-chain deployment
Functional now (local):
- Full demo UI: overview, trade, portfolio, faucet simulation, referral, profile
- Wallet connect, Base Sepolia switch/add, test ETH balance read
- Plain login message signing
- Contract compile, 5/5 tests, local deployment simulation

Requires on-chain deployment (paused, needs approval):
- XubeonTestUSDC live on Base Sepolia (config contractAddress is null)
- On-chain faucet claim from the UI
- Updated website redeploy (live site still shows the previous version)
- deploy.html exists locally as a prepared deploy page; do not use until approved

## 6. Test without spending real funds
- Everything runs on localhost and Base Sepolia testnet.
- Demo balance, trades and faucet are simulated; real funds at risk: 0.
- Wallet actions are connect + optional plain message sign only.
- Never enter a seed phrase, private key, password or OTP anywhere.
- Contract tests run on a local Hardhat network with fake accounts.
