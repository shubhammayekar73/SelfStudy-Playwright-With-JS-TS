let a = 10;
console.log("Value of a global is ", a);

function test1() {
  let a = 20;
  console.log("value of function a is ", a);
}

test1();

//let a = 30; // redeclaration throws error so commented
a = 33; // reassignment allowed in let
console.log("value of final a global is ", a);

// hoisting & undefined case

console.log("Value of b is", b); // system prints error & goes to tdz temporary deadzone since declared variable below variable print statetment
let b = 8;
