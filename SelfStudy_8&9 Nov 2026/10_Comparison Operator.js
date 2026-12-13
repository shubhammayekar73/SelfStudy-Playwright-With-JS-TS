let a = 20;
let b = 10;

console.log("Value of a==b is", a == b); // false
console.log("Value of a===b is", a == b); // false
console.log("Value of a==[] is", a == []); // false
console.log("Value of a==20 is", a == "20"); // true because loosely compared
console.log("Value of a===20 is", a === "20"); // false because strictly compared
console.log("Value of undefined== null is", undefined == null); // true because loosely compared
console.log("Value of undefined=== [] is", undefined === "[]"); // false because strictly compared

console.log("Value of a>b is", a > b); // true. a is 20 so greater than b 10
console.log("Value of a<b is", a < b); // false
console.log("Value of a<20 is", a < 20); //false
console.log("Value of a<=20 is", a <= 20); //true
console.log("Value of b>10 is", b > 10); //false
console.log("Value of b>=10 is", b >= 10); //true
