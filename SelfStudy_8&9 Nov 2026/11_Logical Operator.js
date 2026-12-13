let a = 20;
let b = "Test";
let c = 10;
let d = "Test";

console.log("Value of a!=20 is", a != 20); //false
console.log("Value of a!=c is", a != c); //true

console.log("Value of a>=c && b==d is", a >= c && b === d); //true
console.log("Value of a<=12 && b==d is", a <= 12 && b === d); //false
console.log("Value of a < 15 && c === 25 is", a < 15 && c === 25); //false
console.log("Value of a<2 && b!=a is", a < 2 && b != a); //false

console.log("Value of a>=c || b==d is", a >= c || b === d); //true
console.log("Value of a<=12 || b==d is", a <= 12 || b === d); //true
console.log("Value of a < 15 || c === 25 is", a < 15 || c === 25); //false
