// Problem 15: pairWithDifference
// Tier 4, Map (value -> index), the Two Sum family
//
// Task: return [earlierIndex, laterIndex] of two numbers whose difference
// is exactly k (bigger minus smaller = k). Return null if there's none.
// Return the FIRST pair you can complete walking left to right.
//
// Hint: standing on v, the partner you need could be v + k OR v - k.
// That's two checks.
//
// Run: node drills/tier4-map-index/15-pairWithDifference.js

const { check } = require("../check");

const pairWithDifference = (arr, k) => {
  // your code here
};

check(pairWithDifference, [
  { args: [[1, 7, 5, 9], 2], expected: [1, 2], note: "7 - 5 = 2" },
  { args: [[2, 9, 5], 3], expected: [0, 2], note: "5 - 2 = 3" },
  { args: [[3, 8, 1], 5], expected: [0, 1], note: "8 - 3 = 5" },
  { args: [[1, 4], 10], expected: null },
  { args: [[], 1], expected: null },
]);
