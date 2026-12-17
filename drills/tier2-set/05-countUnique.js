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

const countUnique = (arr) => {
  // your code here
};

check(countUnique, [
  { args: [[1, 2, 2, 3, 3, 3]], expected: 3 },
  { args: [[7, 7, 7]], expected: 1 },
  { args: [[5]], expected: 1 },
  { args: [[]], expected: 0 },
  { args: [[-1, 1, -1, 0]], expected: 3 },
]);
