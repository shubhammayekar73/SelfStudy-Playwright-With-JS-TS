var a = 10;
console.log("Value of a global is ", a);

function test1() {
  var a = 20;
  console.log("value of function a is ", a);
}

test1();

var a = 30; // redeclared and reassigned. final value of a is 30
console.log("value of final a global is ", a);

// hoisting & undefined case by declaring variable below print statement

console.log("Value of b is", b); // system prints undefined but no error
var b = 9;
