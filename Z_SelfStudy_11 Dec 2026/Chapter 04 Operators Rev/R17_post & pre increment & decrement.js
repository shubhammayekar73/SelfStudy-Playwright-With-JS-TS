let a = 5;
let b = a++ + a + ++a; // 5+6+7 is 18
console.log(b);

let c = 100;
let d = c-- - --c - c; // 100 - 98-98 is -96
console.log(d);

console.log("5" == 5);
console.log("5" === 5);
console.log(null == undefined, null === undefined);
