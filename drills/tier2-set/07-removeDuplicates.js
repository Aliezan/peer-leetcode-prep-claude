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

const removeDuplicates = (arr) => {
  // your code here
};

check(removeDuplicates, [
  { args: [[3, 1, 3, 2, 1]], expected: [3, 1, 2] },
  { args: [[1, 2, 3]], expected: [1, 2, 3] },
  { args: [[4, 4, 4]], expected: [4] },
  { args: [[]], expected: [] },
]);
