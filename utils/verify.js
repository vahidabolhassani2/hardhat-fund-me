const { run } = require("hardhat");

async function verify(contractAddress, args) {
  console.log("Verifying contract:", contractAddress);
  if (!process.env.ETHERSCAN_API_KEY) {
    console.log("ETHERSCAN_API_KEY not set, skipping verification");
    return;
  }
  try {
    await run("verify:verify", {
      address: contractAddress,
      constructorArguments: args,
    });
    console.log("Contract verified:", contractAddress);
  } catch (error) {
    if (
      error.message &&
      (error.message.toLowerCase().includes("already verified") ||
        error.message
          .toLowerCase()
          .includes("contract source code already verified"))
    ) {
      console.log("Already verified:", contractAddress);
    } else {
      console.error("Verification failed:", error);
    }
  }
}

module.exports = {
  verify,
};
