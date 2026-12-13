function forLoop() {
  for (let a = 0; a <= 5; a++) {
    if (a === 3) continue;
    console.log("Value of a is ", a);
  }
}
forLoop();

// ****************************************

function whileLoop() {
  let b = 1;
  while (b <= 4) {
    console.log("Value of b is", b);
    b++;
  }
}
whileLoop();

// ****************************************

function doWhileLoop() {
  let c = 2;
  do {
    console.log("Test do");
    console.log("Value of c is ", c);
    c++;
  } while (c < 5);
}
doWhileLoop();
