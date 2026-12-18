// Problem 13: canBuild
// Tier 3, Map (value -> how many)
//
// Task: can you write `note` using the letters in `letters`,
// using each letter at most once?
//
// Hint: count what you HAVE, then use letters up one by one.
// What's the condition for "I've run out of this letter"?
//
// Run: node drills/tier3-map-count/13-canBuild.js

const { check } = require("../check");

/**
 * @param {string} note     The text you want to write.
 *                          Lowercase letters a-z only. Can be empty.
 * @param {string} letters  The letters you have. Each one can be used ONCE.
 *                          Lowercase letters a-z only. Can be empty.
 * @returns {boolean}       true if every letter of note can be taken from
 *                          letters, else false.
 *
 * Example
 *   Input:  note = "aa", letters = "ab"
 *   Output: false
 *   Why:    note needs two a's, but letters only has one
 */
const canBuild = (note, letters) => {
  // your code here
};

check(canBuild, [
  { args: ["aa", "aab"], expected: true },
  { args: ["aa", "ab"], expected: false, note: "only one a to use" },
  { args: ["a", "b"], expected: false },
  { args: ["", "abc"], expected: true, note: "an empty note needs nothing" },
  { args: ["abc", "cba"], expected: true },
]);
