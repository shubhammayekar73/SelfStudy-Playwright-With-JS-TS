let a = 20;
let b = 10;

// before ?? if value is null or undefined then value showing after ?? gets stored in the variable
// This is example of nullish coalescing operator

let c = null ?? 30;

console.log("Value of c is", c);

let d = undefined ?? 50;
console.log("Value of d is ", d);

let e;
let f = e ?? "This is cat";
console.log("Value of f is ", f);
