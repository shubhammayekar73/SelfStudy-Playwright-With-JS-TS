let a = 10;
let b = 5;

//way 1
let c = a > b ? a : b;
console.log("largest of two number using ternary is ", c);

// way 2 :
console.log("largest of two using Math is ", Math.max(a, b));

// way 3 :
if (a > b) {
  console.log("By using if-else, a is largest");
} else {
  console.log("By using if-else, b is largest");
}
