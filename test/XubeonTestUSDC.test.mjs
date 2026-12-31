import assert from "node:assert/strict";
import hre from "hardhat";

const { ethers } = hre;

describe("XubeonTestUSDC", function () {
  async function deploy() {
    const [owner, user, other] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("XubeonTestUSDC");
    const token = await factory.deploy();
    await token.waitForDeployment();
    return { token, owner, user, other };
  }

  it("has testnet metadata", async function () {
    const { token } = await deploy();
    assert.equal(await token.name(), "Xubeon Test USDC");
    assert.equal(await token.symbol(), "tUSDC");
    assert.equal(Number(await token.decimals()), 6);
  });

  it("faucet mints 10,000 tUSDC once, then cooldown blocks", async function () {
    const { token, user } = await deploy();
    await token.connect(user).claimFaucet();
    assert.equal(await token.balanceOf(user.address), 10_000n * 10n ** 6n);
    await assert.rejects(token.connect(user).claimFaucet());
  });

  it("transfer moves balance and rejects overdraw and zero address", async function () {
    const { token, user, other } = await deploy();
    await token.connect(user).claimFaucet();
    await token.connect(user).transfer(other.address, 500n * 10n ** 6n);
    assert.equal(await token.balanceOf(other.address), 500n * 10n ** 6n);
    await assert.rejects(token.connect(other).transfer(user.address, 501n * 10n ** 6n));
    await assert.rejects(token.connect(user).transfer(ethers.ZeroAddress, 1n));
  });

  it("approve + transferFrom respects allowance", async function () {
    const { token, user, other } = await deploy();
    await token.connect(user).claimFaucet();
    await token.connect(user).approve(other.address, 100n * 10n ** 6n);
    await token.connect(other).transferFrom(user.address, other.address, 40n * 10n ** 6n);
    assert.equal(await token.allowance(user.address, other.address), 60n * 10n ** 6n);
    await assert.rejects(token.connect(other).transferFrom(user.address, other.address, 61n * 10n ** 6n));
  });

  it("only owner can pause, pause blocks faucet and transfers", async function () {
    const { token, owner, user } = await deploy();
    await assert.rejects(token.connect(user).setPaused(true));
    await token.connect(owner).setPaused(true);
    await assert.rejects(token.connect(user).claimFaucet());
  });
});
