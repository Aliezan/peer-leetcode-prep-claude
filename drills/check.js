// Tiny test helper for the drills. You don't need to edit this file.
// Usage inside a drill file:
//   check(myFunction, [
//     { args: [[1, 2, 3], 4], expected: 2 },
//   ]);

const { isDeepStrictEqual, inspect } = require("node:util");

const show = (value) => inspect(value, { depth: 4, breakLength: Infinity });

function check(fn, cases) {
  let passed = 0;

  for (const { args, expected, note } of cases) {
    const call = `${fn.name}(${args.map(show).join(", ")})`;
    let got;

    try {
      got = fn(...args);
    } catch (err) {
      console.log(`  FAIL  ${call}\n        threw: ${err.message}`);
      continue;
    }

    if (isDeepStrictEqual(got, expected)) {
      passed++;
      console.log(`  PASS  ${call} -> ${show(got)}`);
    } else {
      const hint = got === undefined ? "   (not written yet, or a missing return?)" : "";
      console.log(`  FAIL  ${call}\n        got:      ${show(got)}${hint}\n        expected: ${show(expected)}`);
      if (note) console.log(`        note:     ${note}`);
    }
  }

  const total = cases.length;
  console.log(`\n  ${passed}/${total} passed${passed === total ? "  -- all green!" : ""}\n`);
  if (passed !== total) process.exitCode = 1;
}

module.exports = { check };
