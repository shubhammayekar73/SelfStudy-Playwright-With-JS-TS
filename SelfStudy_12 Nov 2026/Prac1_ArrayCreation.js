function arrayC1() {
  let a = [40, 10, 25, 20, 30, 20.5]; // standard way of array create
  let b = [20, true, 123.45, "Jace", false]; // mixed array

  console.log("Array values of a are :", a);
  console.log("Array values of b are :", b);
}
arrayC1();
console.log("------------------------------------------");
// *********************************************************

function arrayC2() {
  let c = new Array(3); //array constructor way of array creation
  c[0] = [1, 2];
  c[1] = ["Red", true, 567.89];

  console.log("Array values of c[0] are :", c[0]);
  console.log("Array values of c[1] are :", c[1]);
  // output is  [ [ 1, 2 ], [ 'Red', true, 567.89 ], <1 empty item> ] , c[3] is not assigned value so prints empty in output
  console.log("Array values of c before modifying are :", c);
}
arrayC2();
console.log("------------------------------------------");
// *********************************************************

function arrayC3() {
  let d = new Array(10, "Yess", false); // this 3rd way of arraycreation is rarely used
  console.log("Value of d is :", d);

  for (let newD of d) {
    // for..of prints array in clean way
    console.log("Value of newD is :", newD);
  }
}
arrayC3();
console.log("------------------------------------------");
// *********************************************************

function arrayC4() {
  let e = Array.of(12, 46, 30); //4th way of Arraycreation, rarely used
  console.log("Value of e is ", e);
  console.log("Length of e is ", e.length); // .length is array property

  for (let i; i <= e.length; i++) {
    // using
    console.log("Value of e[i] is=", e[i]);
  }
}
arrayC4();
console.log("------------------------------------------");
// *********************************************************

function arrayC5() {
  let f = Array.from("Testing"); // rarely used way. And .from is used only for string value arrays.
  console.log("Value of f is= ", f);
}
arrayC5();
console.log("------------------------------------------");
// *********************************************************
