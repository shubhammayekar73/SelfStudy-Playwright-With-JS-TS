function testadd() {
  let a = 5;
  let b = 10;
  let c = 15;
  let d = 20;

  //way 1
  a = a + 1;
  console.log(a);

  // way 2
  b += 1;
  console.log(b);

  // way 3
  c++;
  console.log(c);

  // way 4
  ++d;
  console.log(d);
}

function testsub() {
  let a = 5;
  let b = 10;
  let c = 15;
  let d = 20;

  //way 1
  a = a - 1;
  console.log(a);

  // way 2
  b -= 1;
  console.log(b);

  // way 3
  c--;
  console.log(c);

  // way 4
  --d;
  console.log(d);
}

testadd();
testsub();
