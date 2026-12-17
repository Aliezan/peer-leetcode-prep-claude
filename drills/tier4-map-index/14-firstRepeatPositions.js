// Problem 14: firstRepeatPositions
// Tier 4, Map (value -> index), the Two Sum family
//
// Task: for the first value that repeats (same meaning as problem 6),
// return [firstIndex, secondIndex]. Return null if nothing repeats.
//
// This is problem 6, but you return INDICES, so Set -> Map.
// It's the same jump as rung 4 -> rung 5 of Two Sum.
//
// Run: node drills/tier4-map-index/14-firstRepeatPositions.js

const { check } = require("../check");

const firstRepeatPositions = (arr) => {
  // your code here
};

check(firstRepeatPositions, [
  { args: [[7, 3, 9, 3, 7]], expected: [1, 3] },
  { args: [[1, 2, 3]], expected: null },
  { args: [[5, 5]], expected: [0, 1] },
  { args: [[2, 4, 6, 8, 2]], expected: [0, 4] },
  { args: [[]], expected: null },
]);
