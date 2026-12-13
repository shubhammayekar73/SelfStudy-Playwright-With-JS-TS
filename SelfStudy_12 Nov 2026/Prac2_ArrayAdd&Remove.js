function arrayOtherBasics() {
  let arr = [20, 4, 3, 1, 2];
  console.log("Value of arr before modifying is", arr); //array print
  console.log("Length of array is", arr.length); //array length

  arr[2] = "Inserted a string value"; // modified arr[2] index value from 3 to String value
  console.log("Value of arr after modifying is", arr);
}
arrayOtherBasics();
console.log("------------------------------------------");
// *********************************************************

function arrayIndex() {
  let brr = [10, 5, true];
  let c = brr.at(1);
  console.log("Value of c which stores index 1 is", c);
  //  console.log(brr.at(1));
  let d = brr.at(-1); // -1 means from reverse it starts, i.e. from last so -1 value from reverse is true value
  console.log("Value of c which stores index -1 is", d);
}
arrayIndex();
console.log("------------------------------------------");
// *********************************************************

function arrayAddFromLast() {
  let crr = [10, 20, 30, 40];
  console.log("Value of crr is : ", crr);
  let add1 = crr.push(5, 4); // add1 prints 6 items after these two adds up in original array crr
  console.log("After adding item in array, value is : ", crr); // .push prints new additional items from last
}
arrayAddFromLast();
console.log("------------------------------------------");
// *********************************************************

function arrayRemoveFromLast() {
  let drr = [10, 20, 30, 40];
  console.log("Value of drr is : ", drr);
  let remove1 = drr.pop(); // remove1 prints 3 items after these 1 item removed in original array drr
  console.log("After removing item in array, value is : ", drr); // .pop prints og array with removed updations from last
}
arrayRemoveFromLast();
console.log("------------------------------------------");
// *********************************************************

function arrayAddFromFirst() {
  let err = [10, 20, 30, 40];
  console.log("Value of err is : ", err);
  let add2 = err.unshift(7, 8); // add2 prints 6 items after these two adds up in original array crr
  console.log("After adding item in array, value is : ", err); // .unshift prints new additional items from start
}
arrayAddFromFirst();
console.log("------------------------------------------");
// *********************************************************

function arrayRemoveFromFirst() {
  let frr = [10, 20, 30, 40];
  console.log("Value of frr is : ", frr);
  let remove2 = frr.shift(); // remove2 prints 3 items after these 1 item removed in original array frr
  console.log("After removing item in array, value is : ", frr); // .shift prints og array with removed updations from start
}
arrayRemoveFromFirst();
console.log("------------------------------------------");
// *********************************************************

function arraySpliceAddRemove() {
  let grr = [10, 20, 30, 40];
  console.log("Value of grr is : ", grr);
  let remove1 = grr.splice(2, 1, true); // splice does : at 2nd index position 1 element i.e. 30 value gets removed and added item value as true in its place
  console.log("After removing & adding item in array, value is : ", grr);
}
arraySpliceAddRemove();
console.log("------------------------------------------");
// *********************************************************
