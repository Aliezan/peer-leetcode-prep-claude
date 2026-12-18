// Problem 6: firstRepeated
// Tier 2, Set ("have I seen it?")
//
// Task: return the first VALUE that shows up a second time, or null if
// nothing repeats. "First" means: the repeat that happens earliest as you
// walk left to right.
//
// Before you code (30 seconds, say it out loud):
//   Sentence: "For each ___, I check whether ___; if yes ___, otherwise ___."
//   Shape:    any / all / find / accumulate?
//   Tool:     plain variable / Set / Map?
//
// Run: node drills/tier2-set/06-firstRepeated.js

const { check } = require("../check");

/**
 * @param {number[]} arr     The numbers to walk through, left to right.
 *                           Can be empty. May contain negatives.
 * @returns {number | null}  The first VALUE (not index) that shows up a second
 *                           time, or null if no value repeats.
 *
 * Example
 *   Input:  arr = [5, 3, 4, 3, 5]
 *   Output: 3
 *   Why:    the second 3 (index 3) comes before the second 5 (index 4)
 */
const firstRepeated = (arr) => {
  const set = new Set()

  for (let i = 0; i < arr.length; i++) {
    if (set.has(arr[i])) {
      return arr[i]
    }
    set.add(arr[i])
  }
  return null
};

check(firstRepeated, [
  { args: [[5, 3, 4, 3, 5]], expected: 3, note: "the 3 repeats (index 3) before the 5 does (index 4)" },
  { args: [[1, 2, 3]], expected: null },
  { args: [[8, 8]], expected: 8 },
  { args: [[]], expected: null },
  { args: [[2, 1, 1, 2]], expected: 1 },
]);
