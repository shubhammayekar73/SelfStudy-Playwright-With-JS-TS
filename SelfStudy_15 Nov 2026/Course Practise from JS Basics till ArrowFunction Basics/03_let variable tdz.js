// re-declaration not allowed and re-assignment allowed  in same scope. Redeclaration and reassignment can happen in different scopes

let a = 10;
console.log("Initially, value of a is ", a);

function test() {
  let a = 30;
  console.log("Value of a inside function is ", a);
}
test();

let a = 20; // error since re-declared
console.log("Now, value of a is ", a);

// ********************************************************
//  tdz,  since variable declaration is written below print statement , it prints output as error

console.log("Value of b is", b);
var b = 40;
