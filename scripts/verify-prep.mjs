import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const config = JSON.parse(readFileSync(new URL("../config/testnet.json", import.meta.url)));
assert.equal(config.chainId, 84532);
assert.equal(config.chainIdHex, "0x14a34");
assert.equal(config.rpcUrl, "https://sepolia.base.org");
assert.ok(config.contractAddress === null || /^0x[0-9a-fA-F]{40}$/.test(config.contractAddress));

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
for (const needle of ["walletConnect", "walletSign", "0x14a34", "personal_sign", "Testnet demo"]) {
  assert.ok(html.includes(needle), `missing ${needle}`);
}
assert.ok(!html.includes("eth_sendTransaction"), "UI must not send transactions in demo mode");

const artifact = JSON.parse(readFileSync(new URL("../artifacts/contracts/XubeonTestUSDC.sol/XubeonTestUSDC.json", import.meta.url)));
const fns = artifact.abi.filter((x) => x.type === "function").map((x) => x.name);
for (const fn of ["claimFaucet", "transfer", "approve", "transferFrom", "setPaused"]) {
  assert.ok(fns.includes(fn), `missing ${fn}`);
}
console.log("verify-prep OK: config, wallet UI, contract ABI. Contract address:", config.contractAddress);
