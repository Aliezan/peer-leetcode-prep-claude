// Problem 12: isAnagram
// Tier 3, Map (value -> how many)
//
// Task: return true if both words use exactly the same letters,
// the same number of times.
//
// Hint: is there a quick check you can do before counting anything?
//
// Run: node drills/tier3-map-count/12-isAnagram.js

const { check } = require("../check");

/**
 * @param {string} a     First word. Lowercase letters a-z only. Can be empty.
 * @param {string} b     Second word. Lowercase letters a-z only. Can be empty.
 * @returns {boolean}    true if a and b use exactly the same letters the same
 *                       number of times (order doesn't matter), else false.
 *
 * Example
 *   Input:  a = "listen", b = "silent"
 *   Output: true
 *   Why:    both have one each of e, i, l, n, s, t
 */
const isAnagram = (a, b) => {
  // your code here
};

check(isAnagram, [
  { args: ["listen", "silent"], expected: true },
  { args: ["rat", "car"], expected: false },
  { args: ["aab", "abb"], expected: false, note: "same letters, different counts" },
  { args: ["ab", "abc"], expected: false },
  { args: ["", ""], expected: true },
]);
