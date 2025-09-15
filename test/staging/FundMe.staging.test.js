const { ethers, getNamedAccounts, network } = require("hardhat");
const { developmentChains } = require("../../helper-hardhat-config");
const { assert, expect } = require("chai");

developmentChains.includes(network.name)
  ? describe.skip
  : describe("FundMe", async () => {
      let fundMe;
      let deployer;
      let sendValue = ethers.utils.parseEther("0.001");
      beforeEach(async () => {
        deployer = (await getNamedAccounts()).deployer;
        fundMe = await ethers.getContract("FundMe", deployer);
      });
      it("allows people to fund and withdraw", async () => {
        await fundMe.fund({ value: sendValue, gasLimit: 300000 });
        await fundMe.withdraw();

        const response = await fundMe.getAddressToAmountFunded(deployer);
        const endingBalance = await fundMe.provider.getBalance(fundMe.address);
        assert.equal(endingBalance.toString(), "0");

        // assert.equal(response.toString(), sendValue.toString());
        // await fundMe.withdraw();
      });
    });
