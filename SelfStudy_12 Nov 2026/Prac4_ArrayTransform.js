let marks = [100, 200, 300, 400];
console.log("Array value of marks is ", marks);

let a = marks.map((n) => (n > 100 ? "Pass" : "Fail")); // .map() transforms and prints into new array without affecting the original array
console.log("Array value of a map is ", a);

let b = marks.filter((n) => n > 200); //filter() will filter values greater than specified condition value and will print
console.log("Array value of a filter is ", b);

let c = marks.reduce((sum, s) => sum + s, 0); // .reduce"() will calculate all sum. 0 means skip 0th index
console.log("Array value of reduce/sum is ", c);

// *********************************************************

let g1 = [[1, 2], [2], [5, 6, 20]];
let gg = g1.flat();
console.log("Value of gg is", gg); // .flat prints all nested arrays in 1 single array
