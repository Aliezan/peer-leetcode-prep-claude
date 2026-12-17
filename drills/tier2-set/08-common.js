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

const common = (a, b) => {
  // your code here
};

check(common, [
  { args: [[1, 2, 2, 3], [2, 3, 4]], expected: [2, 3] },
  { args: [[1, 2], [3, 4]], expected: [] },
  { args: [[5, 5, 5], [5]], expected: [5], note: "list each value once" },
  { args: [[], [1, 2]], expected: [] },
  { args: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9] },
]);
