// Problem 7: removeDuplicates
// Tier 2, Set ("have I seen it?")
//
// Task: return a NEW array that keeps only the first copy of each value,
// in the original order. Don't change the input array.
//
// Before you code (30 seconds, say it out loud):
//   Sentence: "For each ___, I check whether ___; if yes ___, otherwise ___."
//   Shape:    any / all / find / accumulate?
//   Tool:     plain variable / Set / Map?  (you may need two things here)
//
// Run: node drills/tier2-set/07-removeDuplicates.js

const { check } = require("../check");

/**
 * @param {number[]} arr  The numbers to clean up. Can be empty.
 *                        Do NOT change this array.
 * @returns {number[]}    A NEW array with only the first copy of each value,
 *                        in the same order they first appeared in arr.
 *
 * Example
 *   Input:  arr = [3, 1, 3, 2, 1]
 *   Output: [3, 1, 2]
 *   Why:    the second 3 and the second 1 are dropped
 */
const removeDuplicates = (arr) => {
  const set = new Set()
  const arrayR = []

  for (const v of arr) {
    if (arr.length !== 0) {
    set.add(v)
    }
  }
  for (const v of set) {
    arrayR.push(v)
  }

  return arrayR
};

check(removeDuplicates, [
  { args: [[3, 1, 3, 2, 1]], expected: [3, 1, 2] },
  { args: [[1, 2, 3]], expected: [1, 2, 3] },
  { args: [[4, 4, 4]], expected: [4] },
  { args: [[]], expected: [] },
]);
