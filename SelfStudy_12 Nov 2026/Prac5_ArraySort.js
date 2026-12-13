let a = [2, 3, 1, 10, 5];
let bb = ["One", "Apple", "W", "PP", "PA"];

let c = bb.sort(); // .sort() used mainly to sort string values
console.log("String sorted value is=", c);

let d = a.sort((a, b) => a - b);
console.log("Numbers sorted in ascending = ", d);

let e = a.sort((b, a) => a - b);
console.log("Numbers sorted in descending = ", e);
