let num = 10;

// way 1
let a = num % 2 === 0 ? "Even number" : "Odd number";
console.log("using ternary operator, the number is ", a);

// way 2
if (num % 2 === 0) {
  console.log("Using If-Else, the number is even");
} else {
  console.log("Using If-Else, the number is odd");
}

// way3
switch (true) {
  case num % 2 === 0:
    console.log("Using switch case, number is even");
    break;

  default:
    console.log("Using switch case, number is odd");
}
