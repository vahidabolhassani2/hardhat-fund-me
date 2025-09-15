const { deployments, ethers, getNamedAccounts, network } = require("hardhat");
const { developmentChains } = require("../../helper-hardhat-config");
const { assert, expect } = require("chai");

// 🔹 Helper to ensure deployments exist
async function mustGet(name, signer) {
  const deployment = await deployments.getOrNull(name);
  assert(
    deployment,
    `${name} was not deployed. Check your deploy script tags!`,
  );
  return ethers.getContract(name, signer);
}
developmentChains.includes(network.name)
  ? describe.skip
  : describe("FundMe", async () => {
      let fundMe;
      let deployer;
      let mockV3aggregator;
      const sendValue = ethers.utils.parseEther("1"); //1 ETH

      beforeEach(async () => {
        deployer = (await getNamedAccounts()).deployer;

        // run all deploy scripts with the "all" tag
        await deployments.fixture(["all"]);

        // ✅ safer loading of contracts
        fundMe = await mustGet("FundMe", deployer);
        mockV3aggregator = await mustGet("MockV3Aggregator", deployer);
      });

      describe("constructor", async () => {
        it("sets the aggregator address correctly", async () => {
          const response = await fundMe.getPriceFeed();
          assert.equal(
            response,
            mockV3aggregator.address,
            "Price feed address was not set to the mock correctly",
          );
        });
        describe("fund", async () => {
          it("Fails if you don't send enough ETHs", async () => {
            await expect(fundMe.fund()).to.be.revertedWith(
              "You need to spend more ETH!",
            );
          });
          it("updated the amount funded data structure", async () => {
            await fundMe.fund({ value: sendValue });
            const response = await fundMe.getAddressToAmountFunded(deployer);
            assert.equal(response.toString(), sendValue.toString());
          });
          it("Adds funder to array of funders", async () => {
            await fundMe.fund({ value: sendValue });
            const funder = await fundMe.getFunder(0);
            assert.equal(funder, deployer);
          });
        });
        describe("withdraw", async () => {
          beforeEach(async () => {
            await fundMe.fund({ value: sendValue });
          });
          it("Withdraw ETH from a single funder", async () => {
            //Arrange
            const startingFundMeBalance = await fundMe.provider.getBalance(
              fundMe.address,
            );
            const startingDeployerBalance =
              await fundMe.provider.getBalance(deployer);
            //Act
            const transactionResponse = await fundMe.withdraw();
            const transactionReceipt = await transactionResponse.wait(1);
            const { gasUsed, effectiveGasPrice } = transactionReceipt;
            const gasCost = gasUsed.mul(effectiveGasPrice);

            const endingFundMeBalance = await fundMe.provider.getBalance(
              fundMe.address,
            );
            const endingDeployerBalance =
              await fundMe.provider.getBalance(deployer);

            //Assert
            assert.equal(endingFundMeBalance, 0);
            assert.equal(
              startingFundMeBalance.add(startingDeployerBalance).toString(),
              endingDeployerBalance.add(gasCost).toString(),
            );
          });
          it("allows us to withdraw with multiple funders", async () => {
            //Arrange
            const accounts = await ethers.getSigners();
            for (let i = 1; i < 6; i++) {
              const fundMeConnectedContract = await fundMe.connect(accounts[i]);
              await fundMeConnectedContract.fund({ value: sendValue });
            }
            const startingFundMeBalance = await fundMe.provider.getBalance(
              fundMe.address,
            );
            const startingDeployerBalance =
              await fundMe.provider.getBalance(deployer);

            //Act
            const transactionResponse = await fundMe.withdraw();
            const transactionReceipt = await transactionResponse.wait(1);
            const { gasUsed, effectiveGasPrice } = transactionReceipt;
            const gasCost = gasUsed.mul(effectiveGasPrice);

            const endingFundMeBalance = await fundMe.provider.getBalance(
              fundMe.address,
            );
            const endingDeployerBalance =
              await fundMe.provider.getBalance(deployer);

            //Assert
            assert.equal(endingFundMeBalance, 0);
            assert.equal(
              startingFundMeBalance.add(startingDeployerBalance).toString(),
              endingDeployerBalance.add(gasCost).toString(),
            );

            //Make sure that the funders are reset properly
            await expect(fundMe.getFunder(0)).to.be.reverted;
            for (let i = 1; i < 6; i++) {
              assert.equal(
                await fundMe.getAddressToAmountFunded(accounts[i].address),
                0,
              );
            }
          });
          it("only allows the owner to withdraw", async () => {
            const accounts = await ethers.getSigners();
            const attacker = accounts[1];
            const attackerConnectedContract = await fundMe.connect(attacker);
            await expect(
              attackerConnectedContract.withdraw(),
            ).to.be.revertedWith("FundMe__NotOwner");
          });
        });
        // If you later add ownership logic back:
        // it("sets the owner correctly", async () => {
        //   const owner = await fundMe.owner();
        //   assert.equal(owner, deployer);
        // });
      });
    });
