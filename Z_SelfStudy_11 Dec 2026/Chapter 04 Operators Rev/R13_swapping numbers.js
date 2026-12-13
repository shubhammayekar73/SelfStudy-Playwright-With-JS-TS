let a = 10;
let b = 5;

// way 1
a = a + b;
b = a - b;
a = a - b;
console.log("using arithmetic, a value is : " + a);
console.log("using arithmetic, b value is : " + b);

// way 2
let c = 20;
let d = 30;
temp = c;
c = d;
d = temp;
console.log("using temp, value of c is ", c);
console.log("using temp, value of d is ", d);
