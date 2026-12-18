// Problem 5: countUnique
// Tier 2, Set ("have I seen it?")
//
// Task: return how many DIFFERENT values the array has.
//
// Before you code (30 seconds, say it out loud):
//   Sentence: "For each ___, I ___."
//   Shape:    any / all / find / accumulate?
//   Tool:     plain variable / Set / Map?
//
// Run: node drills/tier2-set/05-countUnique.js

const { check } = require("../check");

/**
 * @param {number[]} arr  The numbers to look through.
 *                        Can be empty. May contain negatives and repeats.
 * @returns {number}      How many DIFFERENT values arr has. 0 for an empty array.
 *
 * Example
 *   Input:  arr = [1, 2, 2, 3, 3, 3]
 *   Output: 3
 *   Why:    the different values are 1, 2 and 3
 */
const countUnique = (arr) => {
  const set = new Set()

  for (const  v of arr) {
    if (!set.has(v)) {
      set.add(v)
    }
  }

  return set.size
};

check(countUnique, [
  { args: [[1, 2, 2, 3, 3, 3]], expected: 3 },
  { args: [[7, 7, 7]], expected: 1 },
  { args: [[5]], expected: 1 },
  { args: [[]], expected: 0 },
  { args: [[-1, 1, -1, 0]], expected: 3 },
]);
