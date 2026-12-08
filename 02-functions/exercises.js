// ============================================================
// 02 — FUNCTIONS: declarations, arrow functions, scope, callbacks
// Run: node 02-functions/exercises.js
// ============================================================

// Exercise 1: Write a function `rectArea(width, depth)` that
// returns the cross-sectional area of a rectangular channel.
// TODO

// Exercise 2: Write an arrow function `wettedPerimeter` that takes
// width and depth of a rectangular channel and returns width + 2 × depth.
// TODO

// Exercise 3: Write a function `hydraulicRadius(width, depth)` that
// USES rectArea and wettedPerimeter from Exercises 1–2 and returns
// area / wetted perimeter.
// TODO

// Exercise 4: Write a function `describeFlow(froude)` that returns
// "supercritical" if froude > 1, "critical" if froude === 1,
// otherwise "subcritical".
// TODO

// Exercise 5: Write a function `applyToEach(numbers, fn)` that returns
// a NEW array with fn applied to every element. Then use it with an
// arrow function to double [1, 2, 3] into `doubled`.
// TODO

// ------------------------- checks -------------------------
let pass = 0, fail = 0;
function check(label, condition) {
  if (condition) { pass++; console.log("PASS  " + label); }
  else { fail++; console.log("FAIL  " + label); }
}

try { check("Ex 1: rectArea(2.5, 1.2) = 3", rectArea(2.5, 1.2) === 3); } catch { console.log("FAIL  Ex 1"); fail++; }
try { check("Ex 2: wettedPerimeter(2.5, 1.2) = 4.9", Math.abs(wettedPerimeter(2.5, 1.2) - 4.9) < 1e-9); } catch { console.log("FAIL  Ex 2"); fail++; }
try { check("Ex 3: hydraulicRadius(2.5, 1.2) ≈ 0.6122", Math.abs(hydraulicRadius(2.5, 1.2) - 3 / 4.9) < 1e-9); } catch { console.log("FAIL  Ex 3"); fail++; }
try { check("Ex 4: describeFlow(0.5) = 'subcritical'", describeFlow(0.5) === "subcritical"); } catch { console.log("FAIL  Ex 4a"); fail++; }
try { check("Ex 4: describeFlow(2) = 'supercritical'", describeFlow(2) === "supercritical"); } catch { console.log("FAIL  Ex 4b"); fail++; }
try { check("Ex 5: doubled = [2, 4, 6]", JSON.stringify(doubled) === "[2,4,6]"); } catch { console.log("FAIL  Ex 5"); fail++; }

console.log(`\nResult: ${pass} passed, ${fail} failed`);
