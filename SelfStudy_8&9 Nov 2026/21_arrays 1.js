function arrayCreate1() {
  let arr = [3, "Data", true];

  console.log("Before modifying, the Value of array is", arr);
}
arrayCreate1();

// ***************************

function arrayCreate2() {
  let arr = new Array();
  arr[0] = "Test";
  arr[1] = 1;
  arr[2] = true;

  console.log("Before modifying, the Value of array is", arr);

  arr[1] = 122.3;
  console.log("After modifying, the Value of array is", arr);
}
arrayCreate2();

// ********************************

function arrayCreate3() {
  let arr = new Array("Software", 129, false);
  for (let array of arr) {
    console.log("Value of array is", array);
  }
}
arrayCreate3();
