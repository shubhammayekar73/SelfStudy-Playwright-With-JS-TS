// re-declaration and re-assignment allowed

var a = 10;
console.log("Initially, value of a is ", a);

function test() {
  var a = 30;
  console.log("Value of a inside function is ", a);
}
test();

var a = 20;
console.log("Now, value of a is ", a);

// ********************************************************
// no tdz, eventhough variable declaration is written below print statement , it prints output as undefined

console.log("Value of b is", b);
var b = 40;

// *************************************************
// error will shown in output if we declare same identifier as var a and let a and const a
/* var a = 3;
let a = 5;
const a = 4; */
