// SPDX-License-Identifier: SEE LICENSE IN LICENSE
pragma solidity ^0.8.0;

import "@chainlink/local/src/data-feeds/MockV3Aggregator.sol";

// import "@chainlink/contracts/src/v0.8/mocks/MockV3Aggregator.sol";

// # find file in .yarn
// find .yarn -type f -name "MockV3Aggregator.sol"

// # or search text occurrences
// grep -R --line-number "MockV3Aggregator.sol" .yarn

// # list chainlink cache zips
// ls .yarn/cache | grep chainlink

// # list file inside a cache zip (replace ZIPNAME)
// unzip -l .yarn/cache/<ZIPNAME>.zip | grep MockV3Aggregator.sol

// # print the file from the zip to stdout
// unzip -p .yarn/cache/<ZIPNAME>.zip "node_modules/@chainlink/contracts/src/v0.8/mocks/MockV3Aggregator.sol"
