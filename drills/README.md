# Drills: arrays, Set and Map

Small problems, each training one idea. Every file has an empty function
and its tests. Write the function, run the file, get to all green.

## How to run (in Codespaces or any terminal with Node)

```bash
# one drill, with details for every test
node drills/tier2-set/05-countUnique.js

# scoreboard for every drill
npm test
```

No installs needed. It only uses Node's built-ins.

## The tiers

| Tier | Folder | Trains |
|---|---|---|
| 1 | `arrays/` (your existing files) | loop shapes, `if` conditions, return placement |
| 2 | `drills/tier2-set/` | Set: "have I seen it?", check-then-add |
| 3 | `drills/tier3-map-count/` | Map: value -> how many, two loops one after the other |
| 4 | `drills/tier4-map-index/` | Map: value -> index (the Two Sum family) |

Do the tiers in order. You're ready for harder problems when you can do
Tier 4 from a blank file in under 15 minutes each, with no hints.

## Before every problem (30 seconds, out loud)

1. **Sentence:** "For each ___, I check whether ___; if yes ___, otherwise ___."
2. **Shape:** any / all / find / accumulate. This tells you where the `return`s go.
3. **Tool:** plain variable / Set / Map. If Map: key = ___, value = ___.
4. **Return type:** value, index, yes/no, or count?

## Before every run (10 seconds)

- Does every variable start with a real value? (Ask: "if the loop never updates it, what should I return?")
- Does every `if` ask about the right thing? (`has` gives yes/no, `get` gives the stored value.)

## Review loop

Commit and push, then ask Claude to "check my drills".
