// ============================================================
// 03 — ARRAYS & OBJECTS: methods, destructuring, working with data
// Run: node 03-arrays-and-objects/exercises.js
// ============================================================

// A levelling run: reduced levels (RL) at five stations.
const levels = [100.0, 100.45, 100.3, 100.85, 100.4];

// Exercise 1: Use an array method to compute `maxRL`, the highest RL.
// TODO

// Exercise 2: Use filter() to create `above100_4` — only the RLs
// strictly greater than 100.4.
// TODO

// Exercise 3: Use reduce() to compute `sumRL`, the sum of all RLs.
// TODO

// Exercise 4: Create an object `station` describing one survey station:
// { chainage: 200, rl: 100.4, remark: "BM" } — then use destructuring
// to pull `chainage` and `rl` into their own variables.
// TODO

// Exercise 5: Use map() to create `labels` — for each RL, a string like
// "RL 100.45". (Hint: template literals.)
// TODO

// ------------------------- checks -------------------------
let pass = 0, fail = 0;
function check(label, condition) {
  if (condition) { pass++; console.log("PASS  " + label); }
  else { fail++; console.log("FAIL  " + label); }
}

try { check("Ex 1: maxRL = 100.85", maxRL === 100.85); } catch { console.log("FAIL  Ex 1"); fail++; }
try { check("Ex 2: above100_4 = [100.45, 100.85]", JSON.stringify(above100_4) === "[100.45,100.85]"); } catch { console.log("FAIL  Ex 2"); fail++; }
try { check("Ex 3: sumRL = 502", Math.abs(sumRL - 502) < 1e-9); } catch { console.log("FAIL  Ex 3"); fail++; }
try { check("Ex 4: chainage = 200, rl = 100.4", chainage === 200 && rl === 100.4); } catch { console.log("FAIL  Ex 4"); fail++; }
try { check("Ex 5: labels[1] = 'RL 100.45'", labels[1] === "RL 100.45"); } catch { console.log("FAIL  Ex 5"); fail++; }

console.log(`\nResult: ${pass} passed, ${fail} failed`);
