// Problem 16: nearbyDuplicate (LeetCode #219, Contains Duplicate II)
// Tier 4, Map (value -> index), the Two Sum family
//
// Task: return true if some value appears twice with the two copies at
// most k positions apart (laterIndex - earlierIndex <= k).
//
// Hints:
//   - The if has two parts joined with &&.
//   - When you see a value again but it's too far away, what should the
//     Map remember for that value from now on?
//
// Run: node drills/tier4-map-index/16-nearbyDuplicate.js

const { check } = require("../check");

/**
 * @param {number[]} arr  The numbers to check. Can be empty.
 * @param {number} k      The largest gap allowed between the two copies.
 *                        Always >= 0.
 * @returns {boolean}     true if some value appears twice at indices i and j
 *                        where j - i <= k, else false.
 *
 * Example
 *   Input:  arr = [1, 2, 3, 1], k = 3
 *   Output: true
 *   Why:    the 1s are at index 0 and 3, a gap of 3, which is <= 3
 */
const nearbyDuplicate = (arr, k) => {
  // your code here
};

check(nearbyDuplicate, [
  { args: [[1, 2, 3, 1], 3], expected: true, note: "indices 0 and 3, gap 3" },
  { args: [[1, 2, 3, 1, 2, 3], 2], expected: false, note: "every gap is 3" },
  { args: [[1, 0, 1, 1], 1], expected: true, note: "indices 2 and 3" },
  { args: [[1, 2, 1, 9, 9, 9, 1], 2], expected: true },
  { args: [[], 3], expected: false },
]);
