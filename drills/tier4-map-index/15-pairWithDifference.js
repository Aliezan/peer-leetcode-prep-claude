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

/**
 * @param {number[]} arr              The numbers to search. Can be empty.
 * @param {number} k                  The difference you want. Always > 0.
 * @returns {[number, number] | null} [earlierIndex, laterIndex] of the first
 *                                    pair you can complete walking left to
 *                                    right where bigger - smaller === k,
 *                                    or null if there is none.
 *                                    These are INDICES, not values.
 *
 * Example
 *   Input:  arr = [1, 7, 5, 9], k = 2
 *   Output: [1, 2]
 *   Why:    standing on 5 (index 2), its partner 7 (index 1) gives 7 - 5 = 2
 */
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
