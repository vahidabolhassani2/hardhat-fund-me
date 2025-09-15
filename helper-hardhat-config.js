const networkConfig = {
  31337: {
    name: "localhost",
  },
  11155111: {
    name: "sepolia",
    ethUsdPriceFeed: "0x694AA1769357215DE4FAC081bf1f309aDC325306", //https://docs.chain.link/data-feeds/price-feeds
    vrfCoordinatorV2: "0x...",
    gasLane: "0x...",
    subscriptionId: "0",
    callbackGasLimit: "500000",
    mintFee: "10000000000000000",
  },
  137: {
    name: "polygon",
    ethUsdPriceFeed: "0xF9680D99D6C9589e2a93a78A04A279e509205945",
    vrfCoordinatorV2: "0x...",
    gasLane: "0x...",
    subscriptionId: "0",
    callbackGasLimit: "500000",
    mintFee: "10000000000000000",
  },
};

const developmentChains = ["hardhat", "localhost"];
const DECIMALS = 8;
const INITIAL_ANSWER = 2000e8;

module.exports = {
  networkConfig,
  developmentChains,
  DECIMALS,
  INITIAL_ANSWER,
};
