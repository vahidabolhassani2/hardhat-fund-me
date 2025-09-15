const { ethers, getNamedContracts } = require("hardhat");

async function main() {
  const { deployer } = await getNamedAccounts();
  const fundMe = await ethers.getContract("FundMe", deployer);
  console.log("Funding Contract...");
  const txResponse = await fundMe.fund({
    value: ethers.utils.parseEther("0.05"),
    /*gasLimit: 300000,*/
  });
  await txResponse.wait(1);
  console.log("Funded!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
