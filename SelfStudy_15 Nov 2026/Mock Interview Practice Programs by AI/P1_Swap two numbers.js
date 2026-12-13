/* # Part A — Problem Set

## 1. JS Basics, Variables, Hoisting & TDZ

### P1 🟢 Swap two numbers
`a = 5`, `b = 10`. Swap them and print both. Solve it **three ways**: temp variable, 
arithmetic, destructuring.

**Expected:** `a = 10, b = 5 */

// -------------Swap 2 nos using temp variable--------------------------------------------

function swapTemp() {
  let a = 5;
  let b = 10;
  let c;

  c = a;
  a = b;
  b = c;
  console.log("After swapping, Value of Variable a is ", a);
  console.log("After swapping, Value of Variable b is ", b);
  console.log("After swapping, Value of Temporary Variable is ", c);
}
swapTemp();

// --------------Swap 2 nos using arithmetic------------------------------------- -----

function swapArithmetic() {
  let a = 5;
  let b = 10;

  a = a + b; // 5+10 is 15 , a is 15
  b = a - b; //  15-10 is 5 , new value of b is 5
  a = a - b; //   15-5 is 5 , new value of a is 10

  console.log("After swapping, Value of Variable a is ", a);
  console.log("After swapping, Value of Variable b is ", b);
}
swapArithmetic();

// --------------Swap 2 nos using destructuring------------------------------------- -----

function swapDestructuring() {
  let a = 5;
  let b = 10;
  [a, b] = [b, a];

  console.log("After swapping, Value of Variable a is ", a);
  console.log("After swapping, Value of Variable b is ", b);
}

swapDestructuring();
