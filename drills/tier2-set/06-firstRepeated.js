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

const firstRepeated = (arr) => {
  // your code here
};

check(firstRepeated, [
  { args: [[5, 3, 4, 3, 5]], expected: 3, note: "the 3 repeats (index 3) before the 5 does (index 4)" },
  { args: [[1, 2, 3]], expected: null },
  { args: [[8, 8]], expected: 8 },
  { args: [[]], expected: null },
  { args: [[2, 1, 1, 2]], expected: 1 },
]);
