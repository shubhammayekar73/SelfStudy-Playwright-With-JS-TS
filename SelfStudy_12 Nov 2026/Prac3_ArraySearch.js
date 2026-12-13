let arr = ["Testing", 455.67, false, 89];
console.log("Value of arr is=", arr);

// *********************************************************

let a1 = arr.indexOf(89); //searches the index of 89 value from start side
console.log("IndexOf 89 value is : ", a1);

// *********************************************************

let b1 = arr.lastIndexOf(455.67); //searches the index of 455.67 value from last side
console.log("LastIndexOf 455.67 value is : ", b1);
let bb1 = arr.lastIndexOf(45); //searches the index of 45 value from last side. returns -1 if not exist
console.log("LastIndexOf 45  value is : ", bb1);

// *********************************************************

let c1 = arr.includes("Testing"); //prints true if value present in array
console.log("Post-searching the Include value is : ", c1);
let d1 = arr.includes("ED"); //prints false if value present in array
console.log("Post-searching the Include value is : ", d1);

console.log("------------------------------------------");

// *********************************************************

let arr2 = [12, 20, 5, 10];
let r1 = arr2.find((e) => e > 5);
console.log("1st Item greater than specified condition is : ", r1); // 12. prints 1st element value 10 from start whichever is greater than specified condition value.

// *********************************************************

let e1 = arr2.findIndex((f) => f > 5);
console.log("Items greater than specified condition e1 Value is : ", e1); // 0. prints 1st element index value from start whichever is greater than specified condition value

// *********************************************************
let s1 = arr2.findLast((g) => g > 5);
console.log("Items greater than specified condition f1 Value is : ", s1); //10. prints 1st element  value 10 from last whichever is greater than specified condition value. 10

// *********************************************************

let f1 = arr2.findLastIndex((f) => f > 12);
console.log("Items greater than specified condition f1 Value is : ", f1); // 1. prints 1st element index value from last whichever is greater than specified condition value

console.log("------------------------------------------");
