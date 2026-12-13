let a = 20;
let b = 10;

function arithmeticOperator() {
  let c = a + b;
  console.log("Value of c is ", c);

  let d = a - b;
  console.log("Value of d is ", d);

  let e = a * b;
  console.log("Value of e is ", e);

  let f = a / b;
  console.log("Value of f is ", f);

  let g = a % b;
  console.log("Value of g is ", g);

  let h = a ** b;
  console.log("Value of h is ", h);
}
arithmeticOperator();

// ***********************************************************

function assignmentOperator() {
  let aa = 100; // = is assignment operator
  console.log("Value of aa is ", aa);

  let bb = (a += 20); // a+=20 is a=a+20 means 20+20 is 40
  console.log("Value of bb is ", bb);

  let cc = (a -= 20);
  console.log("Value of cc is ", cc);

  let dd = (a *= 20);
  console.log("Value of dd is ", dd);

  let ee = (a /= 20);
  console.log("Value of ee is ", ee);

  let ff = (a %= 20);
  console.log("Value of ff is ", ff);
}
assignmentOperator();

// ***********************************************************

function comparisonOperator() {
  let a1 = 100;
  let b1 = 100;
  let cc = 300;

  let c1 = a1 >= b1;
  console.log("Value of c1 is ", c1);

  let d1 = a1 > b1;
  console.log("Value of d1 is ", d1);

  let e1 = a1 <= b1;
  console.log("Value of e1 is ", e1);

  let f1 = cc < b1;
  console.log("Value of f1 is ", f1);

  let g1 = a1 != b1; // false because both are same
  console.log("Value of g1 is ", g1);

  let h1 = a1 != cc; // true
  console.log("Value of h1 is ", h1);
}
comparisonOperator();

// ***********************************************************

function logicalOperator() {
  console.log("And operator is ", a && b);
}
logicalOperator();
