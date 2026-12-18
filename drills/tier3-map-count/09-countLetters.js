// Problem 9: countLetters
// Tier 3, Map (value -> how many)
//
// Task: return a Map of each letter -> how many times it appears.
// (Same idea as your count_occurences.js, but over a string.)
//
// Hint: you can loop over a string with `for (const ch of str)`.
//
// Run: node drills/tier3-map-count/09-countLetters.js

const { check } = require("../check");

/**
 * @param {string} str              Lowercase letters a-z only. Can be empty.
 * @returns {Map<string, number>}   letter -> how many times it appears.
 *                                  Letters appear in the Map in the order they
 *                                  are first seen. Empty Map for "".
 *
 * Example
 *   Input:  str = "banana"
 *   Output: Map { "b" => 1, "a" => 3, "n" => 2 }
 *   Why:    b once, a three times, n twice
 */
const countLetters = (str) => {
  // your code here
};

check(countLetters, [
  { args: ["banana"], expected: new Map([["b", 1], ["a", 3], ["n", 2]]) },
  { args: ["abc"], expected: new Map([["a", 1], ["b", 1], ["c", 1]]) },
  { args: ["zzz"], expected: new Map([["z", 3]]) },
  { args: [""], expected: new Map() },
]);
