function incrementDecrementTest() {
  let x = 10;
  let y = x++ + ++x + --x - x--;
  console.log("Value of y is ", y);
}
incrementDecrementTest();
