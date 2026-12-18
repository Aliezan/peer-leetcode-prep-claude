// Problem 10: mostFrequent
// Tier 3, Map (value -> how many) + "best so far"
//
// Task: return the value that appears most often.
// The tests never have a tie. Return null for an empty array.
//
// Hint: two loops, one AFTER the other (not nested):
//   1. count everything
//   2. find the "king": the value with the biggest count
// You can loop over a Map with `for (const [value, count] of map)`.
//
// Run: node drills/tier3-map-count/10-mostFrequent.js

const { check } = require("../check");

/**
 * @param {number[]} arr     The numbers to count. Can be empty.
 *                           May contain negatives. The tests never have a tie.
 * @returns {number | null}  The VALUE that appears most often,
 *                           or null for an empty array.
 *
 * Example
 *   Input:  arr = [1, 3, 3, 2, 3, 1]
 *   Output: 3
 *   Why:    3 appears 3 times, 1 appears 2 times, 2 appears once
 */
const mostFrequent = (arr) => {
  // your code here
};

check(mostFrequent, [
  { args: [[1, 3, 3, 2, 3, 1]], expected: 3 },
  { args: [[7]], expected: 7 },
  { args: [[4, 4, 5, 5, 5]], expected: 5 },
  { args: [[-2, -2, 0]], expected: -2 },
  { args: [[]], expected: null },
]);
