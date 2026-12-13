// re-declaration and re-assignment not allowed  in same scope. Redeclaration and reassignment can happen in different scopes

const a = 10;
console.log("Initially, value of a is ", a);

function test() {
  const a = 30;
  console.log("Value of a inside function is ", a);
}
test();

const a = 20; // error since re-declared & re-assigned
console.log("Now, value of a is ", a);

// ********************************************************
//  tdz,  since variable declaration is written below print statement , it prints output as error

console.log("Value of b is", b);
const b = 40;
