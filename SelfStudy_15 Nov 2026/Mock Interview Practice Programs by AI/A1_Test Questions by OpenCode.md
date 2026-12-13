# Mock Interview Practice Programs — JavaScript (Playwright Prep)

Built from the concepts in this repo: Chapters 01–08 + Course Tasks.

**How to use**
- Part A = problem set. Write each answer in a separate `.js` file and run `node fileName.js`.
- Part B = solutions. Don't open it until you have tried the problem.
- Difficulty: 🟢 easy, 🟡 medium, 🔴 tricky.

---

# Part A — Problem Set

## 1. JS Basics, Variables, Hoisting & TDZ

### P1 🟢 Swap two numbers
`a = 5`, `b = 10`. Swap them and print both. Solve it **three ways**: temp variable, arithmetic, destructuring.

**Expected:** `a = 10, b = 5`

### P2 🟡 Predict the output (hoisting & TDZ)
```js
console.log(x);
var x = 10;

console.log(y);
let y = 20;

console.log(z);
const z = 30;
```
Which lines print `undefined`, which throw, and which error type? Then fix the code so it runs.

### P3 🟢 typeof detective
Print `typeof` for: `42`, `"42"`, `true`, `null`, `undefined`, `[1,2]`, `{a:1}`, `function(){}`, `NaN`, `10n`.

**Expected (in order):** `number, string, boolean, object, undefined, object, object, function, number, bigint`

### P4 🟡 Increment / decrement chain
```js
let a = 5;
console.log(a++ + ++a - --a + a-- + ++a);
console.log(a);
```
Predict both outputs **before** running.

### P5 🟡 == vs === drill
Print the result of each and explain the difference:
```js
[] == false
[] === false
null == undefined
null === undefined
null >= 0
null == 0
NaN === NaN
Object.is(NaN, NaN)
0 === -0
Object.is(0, -0)
"1" == 1
"1" === 1
1n == 1
1n === 1
```

### P6 🟢 Max of two & three + even/odd (ternary only)
1. Max of `10` and `25`.
2. Max of `10, 25, 17`.
3. Even/odd for `7`.

Use only the ternary operator for 1 and 2.

### P7 🟡 `??` vs `||`
For each value `0`, `""`, `false`, `null`, `undefined` print `value || "default"` and `value ?? "default"`. Explain when they differ.

### P8 🟡 var vs let block scope
```js
var a = 1;
let b = 2;
const c = 3;

function demo() {
  var a = 10;
  let b = 20;
  console.log(a, b, c);
}
demo();

{
  var a = 100;
  let b = 200;
  console.log(a, b);
}

console.log(a, b);
```
Predict every printed line.

---

## 2. Conditional Statements

### P9 🟢 Grade calculator
Marks 0–100: `90+` A, `80–89` B, `70–79` C, `60–69` D, below 60 Fail, outside 0–100 Invalid.

**Sample:** `85 → B`, `79.5 → C`

### P10 🟢 Leap year check
Divisible by 4 **and not** 100 → leap, **or** divisible by 400 → leap.

**Sample:** `2024 → leap`, `1900 → not leap`, `2000 → leap`

### P11 🟡 Triangle classifier
Given 3 sides:
- any side ≤ 0, or `a+b<=c` (any pair) → "Not a valid triangle"
- all equal → Equilateral
- exactly two equal → Isosceles
- none equal → Scalene

**Sample:** `5,5,5 → Equilateral`, `5,5,8 → Isosceles`, `3,4,5 → Scalene`, `1,2,3 → Not a valid triangle`

### P12 🟢 HTTP status categorizer
`200–299` Success, `300–399` Redirection, `400–499` Client Error, `500–599` Server Error, else Invalid.

**Sample:** `404 → Client Error`, `503 → Server Error`

### P13 🟢 Test case verdict
Compare expected vs actual:
- match → `✅ Test Passed`
- mismatch → `❌ Test Failed — Expected: <expected>, Got: <actual>`

### P14 🟢 Bug severity classifier
Score 1–10: `9–10` Critical (block release), `7–8` High, `4–6` Medium, `1–3` Low, else Invalid.

### P15 🟢 Build health reporter
`100%` Green Build, `90–99.9` Stable, `70–89.9` Unstable, `<70` Broken Build (block deployment), else Invalid.

### P16 🟡 Login lockout (nested if)
Only proceed if the login page is visible. Then:
- attempts `0` → Login successful
- `1` → 2 attempts left
- `2` → 1 attempt left
- `3` → 🔒 Account Locked
- other → invalid attempts

**Sample:** `2 → 1 attempt left before lockout`

---

## 3. Switch Statement

### P17 🟢 Day of week
Input `1–7` → Monday…Sunday, else "Invalid day".

### P18 🟡 Calculator with switch
Input `a`, `b`, operator (`+ - * /`). Print the result. Division by zero → "Cannot divide by zero". Unknown operator → "Invalid operator".

**Sample:** `10, 2, "*" → 20`

### P19 🟢 Switch fall-through grouping
Group items: `banana/apple/mango` → Fruit, `brinjal/potato` → Vegetable, `almonds/cashew` → Dry fruit, else Unknown.

### P20 🟡 Grade with `switch(true)`
Rewrite P9 using `switch (true)` (this is the pattern from `PRG22`).

---

## 4. Loops

### P21 🟢 Sum and average of 1..10
**Expected:** sum `55`, average `5.5`

### P22 🟢 Factorial
`5! = 120`. Also print factorials of 1..5.

### P23 🟢 Multiplication table
Print the table of `7` (7 x 1 = 7 … 7 x 10 = 70).

### P24 🟡 FizzBuzz 1..100
Multiples of 3 → Fizz, of 5 → Buzz, of both → FizzBuzz, else the number.

### P25 🟡 Prime check
`29 → prime`, `1 → not prime`, `49 → not prime`. Also print all primes between 1 and 50.

### P26 🟡 Reverse a number
`12345 → 54321` using a loop, **without** converting to a string.

### P27 🟡 Palindrome number
`121 → palindrome`, `123 → not palindrome`. Use the reverse logic from P26.

### P28 🟡 Fibonacci series
Print the first 8 terms: `0 1 1 2 3 5 8 13`.

### P29 🟢 Count vowels
`"Playwright Automation" → 8` (case-insensitive).

### P30 🟡 Star pyramid
Rows = 4:
```
   *
  ***
 *****
*******
```

### P31 🟡 continue + break
Print 1..20, skip multiples of 3 with `continue`, stop the loop when the number is greater than 17 with `break`.

**Expected:** `1 2 4 5 7 8 10 11 13 14 16 17`

### P32 🟢 do-while demo + attempt counter
1. Show that `do-while` runs at least once even when the condition is false.
2. Simulate up to 3 login attempts and print "Attempt 1/2/3", then "Locked" if still failing.

---

## 5. Arrays — Basics

### P33 🟢 Array stats
`[12, 45, 7, 89, 23]` → min, max, sum, average. Do not use `sort()` for min/max.

**Expected:** min `7`, max `89`, sum `176`, avg `35.2`

### P34 🟡 Second largest
`[10, 50, 20, 40] → 40` (no `sort()`).

### P35 🟡 Reverse an array
`[1,2,3,4] → [4,3,2,1]` using a loop, without `reverse()`.

### P36 🟡 Remove duplicates
`[1,2,2,3,4,4,5] → [1,2,3,4,5]` using `includes()`.

### P37 🟡 Flatten
`[[1,2],[3,[4,5]]]` → print the result of `flat()` and `flat(Infinity)`.

### P38 🟡 Move zeros to end
`[0,1,0,3,12] → [1,3,12,0,0]` (keep the order of non-zero values).

### P39 🔴 Missing number
Given `[1,2,4,5]` (numbers 1..5), find the missing one. Use the `n(n+1)/2` formula.

### P40 🟡 Frequency count
`["pass","fail","pass","skip","pass"]` → `{ pass: 3, fail: 1, skip: 1 }` and print the most frequent.

### P41 🟢 Merge and sort
`[5,2,9]` + `[1,7]` → `[1,2,5,7,9]` using spread and a comparator.

---

## 6. Arrays — map / filter / reduce / some / every

### P42 🟡 Grade pipeline
`marks = [35, 67, 89, 45, 90, 72]`
1. `map` → "Pass"/"Fail" (≥ 40).
2. `filter` → only passed marks.
3. `reduce` → total marks, then average.

### P43 🟢 some / every
`[45, 55, 65]`
1. Is at least one mark above 60? (`some`)
2. Are all marks above 40? (`every`)

Then rewrite both checks using a loop (no callback methods).

### P44 🟡 Test results report
`statuses = ["passed","failed","passed","skipped","passed"]`
- Count each status.
- Print "Any failures?" using `some`.
- Print "All passed?" using `every`.

---

## 7. Arrays — slice / splice / copy

### P45 🟡 slice vs splice
`arr = [10,20,30,40,50]`
1. `slice(0,3)` → print result **and** `arr`.
2. `splice(1,2)` → print removed items **and** `arr`.

Explain which one mutates.

### P46 🔴 Shallow copy trap
```js
let original = [1, 2, 3];
let copy = original;
copy.push(4);
```
1. What is `original` now? Why?
2. Fix it using spread so the original stays `[1,2,3]`.
3. Now try `let nested = [[1],[2]]` — copy it with spread, change `copy[0].push(99)`, and show that the original **inner** array still changes. Explain why.

### P47 🟢 Destructuring + rest
`[10,20,30,40,50]` → `first = 10`, `second = 20`, `rest = [30,40,50]`. Then swap two variables using array destructuring.

### P48 🟡 Rotate left by k
`[1,2,3,4,5]`, `k = 2` → `[3,4,5,1,2]`.

### P49 🟡 Intersection of two arrays
`[1,2,3,4]` and `[3,4,5,6]` → `[3,4]`.

### P50 🟡 Chunk an array
`[1,2,3,4,5,6,7]`, size `3` → `[[1,2,3],[4,5,6],[7]]`.

### P51 🟢 Group even and odd
`[1..10]` → even `[2,4,6,8,10]`, odd `[1,3,5,7,9]` using `filter`.

---

## 8. Functions

### P52 🟢 All four function types
Write one function for each:
1. no argument, no return
2. with argument, no return
3. no argument, with return
4. with argument, with return

Print what each call returns (notice `undefined` for the first two).

### P53 🟡 Declaration vs expression vs arrow (hoisting)
```js
console.log(decl());
function decl() { return "decl ok"; }

console.log(expr());
const expr = () => "expr ok";
```
Which call works and which throws? What if `const expr` is changed to `var expr = function () { return "expr ok"; };` — does the error type change?

### P54 🟢 Calculator using separate functions
Write `add`, `sub`, `mul`, `div` and a `calculate(a, b, op)` that calls the right one. Handle division by zero.

### P55 🔴 Write your own `filter`
Implement `myFilter(arr, callback)` using a `for` loop that returns a new array. Test it with `[10, 25, 40, 55]` keeping values `> 30`.

**Expected:** `[40, 55]`

### P56 🟡 Arrow functions & implicit return
Convert these to arrow functions and print the results:
1. `function greet(name) { return "Hello, " + name; }`
2. `function square(n) { return n * n; }`
3. `function isEven(n) { return n % 2 === 0; }`

Then write one arrow function whose body uses `{ }` without `return` and show the output is `undefined`.

---

# Part B — Solutions

## P1
```js
let a = 5, b = 10;

let temp = a; a = b; b = temp;
console.log(a, b);

a = 5; b = 10;
a = a + b; b = a - b; a = a - b;
console.log(a, b);

a = 5; b = 10;
[a, b] = [b, a];
console.log(a, b);
```

## P2
- `console.log(x)` → `undefined` (var declaration hoisted, value not).
- `console.log(y)` → `ReferenceError: Cannot access 'y' before initialization` (TDZ).
- `console.log(z)` → same `ReferenceError` (TDZ).
Fix: move all `console.log` calls after their declarations.

## P3
```js
const values = [42, "42", true, null, undefined, [1, 2], { a: 1 }, function () {}, NaN, 10n];
for (const v of values) console.log(typeof v);
```

## P4
```js
let a = 5;
console.log(a++ + ++a - --a + a-- + ++a); // 18
console.log(a); // 6
```
`a++`→5 (a=6), `++a`→7 (a=7), `--a`→6 (a=6), `a--`→6 (a=5), `++a`→6 (a=6).

## P5
```js
console.log([] == false, [] === false);              // true false
console.log(null == undefined, null === undefined);  // true false
console.log(null >= 0, null == 0);                   // true false
console.log(NaN === NaN, Object.is(NaN, NaN));       // false true
console.log(0 === -0, Object.is(0, -0));             // true false
console.log("1" == 1, "1" === 1);                    // true false
console.log(1n == 1, 1n === 1);                      // true false
```
`==` coerces types, `===` compares type + value. `Object.is` differs from `===` only for `NaN` and `-0`.

## P6
```js
const a = 10, b = 25, c = 17;
console.log(a > b ? a : b);                              // 25
console.log(a > b ? (a > c ? a : c) : b > c ? b : c);    // 25

const n = 7;
console.log(n % 2 === 0 ? "Even" : "Odd");               // Odd
```

## P7
```js
for (const v of [0, "", false, null, undefined]) {
  console.log(v, "||", v || "default", "??", v ?? "default");
}
```
`||` falls back on any falsy value; `??` only on `null`/`undefined`.

## P8
```
10 20 3
100 200
100 2
```
`var` leaks out of the block, `let`/`const` don't; the function's `var a`/`let b` are local.

## P9
```js
const marks = 85;
if (marks >= 90 && marks <= 100) console.log("A");
else if (marks >= 80 && marks <= 89.9) console.log("B");
else if (marks >= 70 && marks <= 79.9) console.log("C");
else if (marks >= 60 && marks <= 69.9) console.log("D");
else if (marks >= 0 && marks < 60) console.log("Fail");
else console.log("Invalid");
```

## P10
```js
const year = 2024;
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) console.log("leap");
else console.log("not leap");
```

## P11
```js
function triangle(a, b, c) {
  if (a <= 0 || b <= 0 || c <= 0 || a + b <= c || a + c <= b || b + c <= a)
    return "Not a valid triangle";
  if (a === b && b === c) return "Equilateral";
  if (a === b || b === c || a === c) return "Isosceles";
  return "Scalene";
}
console.log(triangle(3, 4, 5)); // Scalene
```

## P12
```js
const code = 404;
if (code >= 200 && code <= 299) console.log("Success");
else if (code >= 300 && code <= 399) console.log("Redirection");
else if (code >= 400 && code <= 499) console.log("Client Error");
else if (code >= 500 && code <= 599) console.log("Server Error");
else console.log("Invalid");
```

## P13
```js
const expected = "Login Successful";
const actual = "Invalid Credentials";
if (expected === actual) console.log("✅ Test Passed");
else console.log(`❌ Test Failed — Expected: ${expected}, Got: ${actual}`);
```

## P14
```js
const score = 9;
if (score >= 9 && score <= 10) console.log("Critical — Block release");
else if (score >= 7) console.log("High");
else if (score >= 4) console.log("Medium");
else if (score >= 1) console.log("Low");
else console.log("Invalid score");
```

## P15
```js
const pct = 95;
if (pct === 100) console.log("Green Build");
else if (pct >= 90 && pct < 100) console.log("Stable — Investigate failures");
else if (pct >= 70 && pct < 90) console.log("Unstable");
else if (pct >= 0 && pct < 70) console.log("Broken Build — Block deployment");
else console.log("Invalid");
```

## P16
```js
const loginPageVisible = true;
const attempts = 2;
if (loginPageVisible) {
  if (attempts === 0) console.log("Login successful");
  else if (attempts === 1) console.log("2 attempts left before lockout");
  else if (attempts === 2) console.log("1 attempt left before lockout");
  else if (attempts === 3) console.log("🔒 Account Locked — Contact support");
  else console.log("Invalid attempts");
} else console.log("Login page not visible");
```

## P17
```js
const day = 3;
switch (day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  case 6: console.log("Saturday"); break;
  case 7: console.log("Sunday"); break;
  default: console.log("Invalid day");
}
```

## P18
```js
function calc(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Cannot divide by zero" : a / b;
    default: return "Invalid operator";
  }
}
console.log(calc(10, 2, "*")); // 20
```

## P19
```js
const item = "almonds";
switch (item) {
  case "banana":
  case "apple":
  case "mango":
    console.log("Fruit");
    break;
  case "brinjal":
  case "potato":
    console.log("Vegetable");
    break;
  case "almonds":
  case "cashew":
    console.log("Dry fruit");
    break;
  default:
    console.log("Unknown");
}
```

## P20
```js
const marks = 85;
switch (true) {
  case marks >= 90 && marks <= 100: console.log("A"); break;
  case marks >= 80 && marks < 90: console.log("B"); break;
  case marks >= 70 && marks < 80: console.log("C"); break;
  case marks >= 60 && marks < 70: console.log("D"); break;
  case marks >= 0 && marks < 60: console.log("Fail"); break;
  default: console.log("Invalid");
}
```

## P21
```js
let sum = 0;
for (let i = 1; i <= 10; i++) sum += i;
console.log("sum", sum, "avg", sum / 10); // 55 5.5
```

## P22
```js
let fact = 1;
for (let i = 1; i <= 5; i++) {
  fact *= i;
  console.log(`${i}! = ${fact}`);
}
```

## P23
```js
for (let i = 1; i <= 10; i++) console.log(`7 x ${i} = ${7 * i}`);
```

## P24
```js
for (let i = 1; i <= 100; i++) {
  let out = "";
  if (i % 3 === 0) out += "Fizz";
  if (i % 5 === 0) out += "Buzz";
  console.log(out || i);
}
```

## P25
```js
function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}
console.log(isPrime(29), isPrime(1), isPrime(49));
const primes = [];
for (let i = 1; i <= 50; i++) if (isPrime(i)) primes.push(i);
console.log(primes);
```

## P26
```js
let n = 12345, reversed = 0;
while (n > 0) {
  reversed = reversed * 10 + (n % 10);
  n = Math.floor(n / 10);
}
console.log(reversed); // 54321
```

## P27
```js
let original = 121, temp = original, rev = 0;
while (temp > 0) {
  rev = rev * 10 + (temp % 10);
  temp = Math.floor(temp / 10);
}
console.log(original === rev ? "palindrome" : "not palindrome");
```

## P28
```js
let a = 0, b = 1;
for (let i = 0; i < 8; i++) {
  console.log(a);
  [a, b] = [b, a + b];
}
```

## P29
```js
const str = "Playwright Automation".toLowerCase();
let count = 0;
for (const ch of str) if ("aeiou".includes(ch)) count++;
console.log(count); // 8
```

## P30
```js
const rows = 4;
for (let i = 1; i <= rows; i++) {
  console.log(" ".repeat(rows - i) + "*".repeat(2 * i - 1));
}
```

## P31
```js
for (let i = 1; i <= 20; i++) {
  if (i > 17) break;
  if (i % 3 === 0) continue;
  console.log(i);
}
```

## P32
```js
let j = 0;
do {
  console.log("runs once:", j);
  j++;
} while (j < 0);

for (let attempt = 1; attempt <= 3; attempt++) {
  console.log("Attempt", attempt);
  if (attempt === 3) console.log("Locked");
}
```

## P33
```js
const arr = [12, 45, 7, 89, 23];
let min = arr[0], max = arr[0], sum = 0;
for (const v of arr) {
  if (v < min) min = v;
  if (v > max) max = v;
  sum += v;
}
console.log(min, max, sum, sum / arr.length); // 7 89 176 35.2
```

## P34
```js
const arr = [10, 50, 20, 40];
let first = -Infinity, second = -Infinity;
for (const v of arr) {
  if (v > first) { second = first; first = v; }
  else if (v > second && v < first) second = v;
}
console.log(second); // 40
```

## P35
```js
const arr = [1, 2, 3, 4];
const reversed = [];
for (let i = arr.length - 1; i >= 0; i--) reversed.push(arr[i]);
console.log(reversed);
```

## P36
```js
const arr = [1, 2, 2, 3, 4, 4, 5];
const unique = [];
for (const v of arr) if (!unique.includes(v)) unique.push(v);
console.log(unique);
```

## P37
```js
const nested = [[1, 2], [3, [4, 5]]];
console.log(nested.flat());
console.log(nested.flat(Infinity));
```

## P38
```js
const arr = [0, 1, 0, 3, 12];
const result = arr.filter((v) => v !== 0);
const zeros = arr.filter((v) => v === 0);
console.log([...result, ...zeros]); // [1,3,12,0,0]
```

## P39
```js
const arr = [1, 2, 4, 5];
const n = 5;
const expected = (n * (n + 1)) / 2;
const actual = arr.reduce((s, v) => s + v, 0);
console.log(expected - actual); // 3
```

## P40
```js
const statuses = ["pass", "fail", "pass", "skip", "pass"];
const counts = {};
for (const s of statuses) counts[s] = (counts[s] || 0) + 1;
console.log(counts);

let most = null, max = 0;
for (const key in counts) {
  if (counts[key] > max) { max = counts[key]; most = key; }
}
console.log(most, max);
```

## P41
```js
const a = [5, 2, 9], b = [1, 7];
console.log([...a, ...b].sort((x, y) => x - y));
```

## P42
```js
const marks = [35, 67, 89, 45, 90, 72];
const grades = marks.map((m) => (m >= 40 ? "Pass" : "Fail"));
const passed = marks.filter((m) => m >= 40);
const total = marks.reduce((s, m) => s + m, 0);
console.log(grades, passed, total, total / marks.length);
```

## P43
```js
const marks = [45, 55, 65];
console.log(marks.some((m) => m > 60));  // true
console.log(marks.every((m) => m > 40)); // true

let anyAbove60 = false, allAbove40 = true;
for (const m of marks) {
  if (m > 60) anyAbove60 = true;
  if (m <= 40) allAbove40 = false;
}
```

## P44
```js
const statuses = ["passed", "failed", "passed", "skipped", "passed"];
const counts = {};
for (const s of statuses) counts[s] = (counts[s] || 0) + 1;
console.log(counts);
console.log("Any failures?", statuses.some((s) => s === "failed")); // true
console.log("All passed?", statuses.every((s) => s === "passed"));   // false
```

## P45
```js
const arr = [10, 20, 30, 40, 50];
console.log(arr.slice(0, 3), arr); // [10,20,30] and [10,20,30,40,50]

const removed = arr.splice(1, 2);
console.log(removed, arr); // [20,30] and [10,40,50]
```
`slice` is non-mutating; `splice` mutates the original.

## P46
```js
let original = [1, 2, 3];
let copy = original;
copy.push(4);
console.log(original); // [1,2,3,4] — same reference

let fixed = [1, 2, 3];
let shallow = [...fixed];
shallow.push(4);
console.log(fixed); // [1,2,3]

let nested = [[1], [2]];
let shallowNested = [...nested];
shallowNested[0].push(99);
console.log(nested); // [[1,99],[2]] — inner arrays still shared
```

## P47
```js
let [first, second, ...rest] = [10, 20, 30, 40, 50];
console.log(first, second, rest); // 10 20 [30,40,50]

let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1
```

## P48
```js
const arr = [1, 2, 3, 4, 5];
const k = 2 % arr.length;
console.log([...arr.slice(k), ...arr.slice(0, k)]);
```

## P49
```js
const a = [1, 2, 3, 4], b = [3, 4, 5, 6];
console.log(a.filter((v) => b.includes(v))); // [3,4]
```

## P50
```js
const arr = [1, 2, 3, 4, 5, 6, 7], size = 3;
const chunks = [];
for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
console.log(chunks);
```

## P51
```js
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(arr.filter((n) => n % 2 === 0));
console.log(arr.filter((n) => n % 2 !== 0));
```

## P52
```js
function type1() { console.log("no arg, no return"); }
function type2(x) { console.log("arg, no return", x); }
function type3() { return "no arg, with return"; }
function type4(x, y) { return x + y; }

console.log(type1());      // undefined
console.log(type2(5));     // undefined
console.log(type3());
console.log(type4(2, 3));  // 5
```

## P53
```js
console.log(decl());
function decl() { return "decl ok"; } // works — declarations are hoisted

console.log(expr()); // ReferenceError (TDZ, const)
const expr = () => "expr ok";
```
With `var expr = function () {...}`, you get `TypeError: expr is not a function` (hoisted but still `undefined`).

## P54
```js
const add = (a, b) => a + b;
const sub = (a, b) => a - b;
const mul = (a, b) => a * b;
const div = (a, b) => (b === 0 ? "Cannot divide by zero" : a / b);

function calculate(a, b, op) {
  if (op === "+") return add(a, b);
  if (op === "-") return sub(a, b);
  if (op === "*") return mul(a, b);
  if (op === "/") return div(a, b);
  return "Invalid operator";
}
console.log(calculate(10, 2, "*")); // 20
```

## P55
```js
function myFilter(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i, arr)) result.push(arr[i]);
  }
  return result;
}
console.log(myFilter([10, 25, 40, 55], (v) => v > 30)); // [40,55]
```

## P56
```js
const greet = (name) => "Hello, " + name;
const square = (n) => n * n;
const isEven = (n) => n % 2 === 0;

console.log(greet("QA"), square(5), isEven(4));

const noReturn = (n) => { n * 2; };
console.log(noReturn(5)); // undefined
```

---

## Suggested practice order
1. Days 1–2: P1, P3, P6, P7, P9, P10, P12, P13, P17
2. Day 3: P2, P4, P5, P8, P14–P16, P18–P20
3. Day 4: P21–P32
4. Day 5: P33–P41
5. Day 6: P42–P51
6. Day 7: P52–P56 + redo the ones you failed
