// Problem 11: firstUniqueChar
// Tier 3, Map (value -> how many)
//
// Task: return the INDEX of the first letter that appears exactly once,
// or -1 if there isn't one.
//
// Hint: two loops, one after the other. What does the first loop build?
// What question does the second loop ask about each letter?
//
// Run: node drills/tier3-map-count/11-firstUniqueChar.js

const { check } = require("../check");

/**
 * @param {string} str  Lowercase letters a-z only. Can be empty.
 * @returns {number}    The INDEX of the first letter that appears exactly once
 *                      in the whole string, or -1 if there is none.
 *
 * Example
 *   Input:  str = "loveleetcode"
 *   Output: 2
 *   Why:    l and o repeat later; v (index 2) appears only once
 */
const firstUniqueChar = (str) => {
  // your code here
};

check(firstUniqueChar, [
  { args: ["leetcode"], expected: 0, note: "l appears once" },
  { args: ["loveleetcode"], expected: 2, note: "v appears once" },
  { args: ["aabb"], expected: -1 },
  { args: ["z"], expected: 0 },
  { args: [""], expected: -1 },
]);
