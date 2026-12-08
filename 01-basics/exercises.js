// ============================================================
// 01 — BASICS: variables, types, operators, conditionals, loops
// Run: node 01-basics/exercises.js
// Replace each TODO with your solution, then run the file —
// the checks at the bottom tell you which exercises pass.
// ============================================================

// Exercise 1: Declare a variable `myName` with your name,
// and a variable `semester` with your current semester (a number).
// TODO

// Exercise 2: A rectangular canal section is 2.5 m wide and 1.2 m deep.
// Declare `width` and `depth`, then compute `area` (width × depth).
// TODO

// Exercise 3: Write an if/else that sets `flowType` to "deep" when
// depth is greater than 1, otherwise "shallow".
// TODO

// Exercise 4: Use a for loop to compute `sumTo100` — the sum of
// all numbers from 1 to 100.
// TODO

// Exercise 5: Use a while loop to count how many times you can
// double 1 before it exceeds 1000. Store the count in `doublings`.
// TODO

// ------------------------- checks -------------------------
let pass = 0, fail = 0;
function check(label, condition) {
  if (condition) { pass++; console.log("PASS  " + label); }
  else { fail++; console.log("FAIL  " + label); }
}

try { check("Ex 1: myName is a non-empty string", typeof myName === "string" && myName.length > 0); } catch { console.log("FAIL  Ex 1: myName not defined"); fail++; }
try { check("Ex 1: semester is a number", typeof semester === "number"); } catch { console.log("FAIL  Ex 1: semester not defined"); fail++; }
try { check("Ex 2: area = 3", area === 3); } catch { console.log("FAIL  Ex 2: area not defined"); fail++; }
try { check("Ex 3: flowType = 'deep'", flowType === "deep"); } catch { console.log("FAIL  Ex 3: flowType not defined"); fail++; }
try { check("Ex 4: sumTo100 = 5050", sumTo100 === 5050); } catch { console.log("FAIL  Ex 4: sumTo100 not defined"); fail++; }
try { check("Ex 5: doublings = 10", doublings === 10); } catch { console.log("FAIL  Ex 5: doublings not defined"); fail++; }

console.log(`\nResult: ${pass} passed, ${fail} failed`);
