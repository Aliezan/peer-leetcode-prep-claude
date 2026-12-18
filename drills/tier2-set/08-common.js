// Problem 8: common
// Tier 2, Set ("have I seen it?")
//
// Task: return the values that appear in BOTH arrays, each listed once,
// in the order they first appear in `a`.
//
// Before you code (30 seconds, say it out loud):
//   Which array goes INTO the Set? Which array do you LOOP over?
//   How do you avoid listing the same value twice?
//
// Run: node drills/tier2-set/08-common.js

const { check } = require("../check");

/**
 * @param {number[]} a   First list. Its order decides the order of the output.
 *                       Can be empty. May contain repeats.
 * @param {number[]} b   Second list. Can be empty. May contain repeats.
 * @returns {number[]}   Values that appear in BOTH a and b, each listed once,
 *                       in the order they first appear in a. [] if none.
 *
 * Example
 *   Input:  a = [1, 2, 2, 3], b = [2, 3, 4]
 *   Output: [2, 3]
 *   Why:    2 and 3 are in both; 2 is listed once even though a has two
 */
const common = (a, b) => {
  const set1 = new Set();
  const set2 = new Set();
  const res = [];


  for (const v of a) {
    set1.add(v)
  }

  for (const v of b) {
    set2.add(v)
  }

  const intersection = set1.intersection(set2);

  for (const v of intersection) {
    res.push(v)
  }

  return res

};

check(common, [
  { args: [[1, 2, 2, 3], [2, 3, 4]], expected: [2, 3] },
  { args: [[1, 2], [3, 4]], expected: [] },
  { args: [[5, 5, 5], [5]], expected: [5], note: "list each value once" },
  { args: [[], [1, 2]], expected: [] },
  { args: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9] },
]);
