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

/**
 * @param {number[]} arr              The numbers to walk through, left to right.
 *                                    Can be empty. May contain negatives.
 * @returns {[number, number] | null} [firstIndex, secondIndex] of the first
 *                                    value that repeats, or null if none does.
 *                                    These are INDICES, not values.
 *
 * Example
 *   Input:  arr = [7, 3, 9, 3, 7]
 *   Output: [1, 3]
 *   Why:    3 is the first value to repeat: first at index 1, again at index 3
 */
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
