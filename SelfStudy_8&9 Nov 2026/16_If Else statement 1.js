function singleIf() {
  if (true) {
    console.log("This is test");
  }
}

singleIf();

//************************************

function ifElse() {
  let a = 20;
  let b = 10;
  if (a > b) {
    console.log("A is greater than B");
  } else {
    console.log("B is greater than A");
  }
}

ifElse();

// **************************************

function ifElseLadder() {
  let c = 40;
  let d = 50;

  if (c > d) {
    console.log("C is greater than D");
  } else if (c === d) {
    console.log("C is equal to D");
  } else {
    console.log("C is less than D");
  }
}

ifElseLadder();

// **************************************

function ifWithoutCurlyBraces() {
  if (true) console.log("Hello world");
}
ifWithoutCurlyBraces();

// ***************************************

function truthyFalsy() {
  if ("String value entered") console.log("Truthy");
  if ([]) console.log("Truthy");
  if (0) console.log("Falsy & won't print");
  if (null) console.log("Falsy & won't print");
  if (undefined) console.log("Falsy & won't print");
}
truthyFalsy();

// ***********************************

function logicalOperators() {
  let user = "NonAdmin";
  let statusCode = 402;
  if (statusCode === 200 && user != "Admin") {
    console.log("success status code");
  } else if (statusCode >= 400 || statusCode <= 404) {
    console.log("client error status code");
  } else {
    console.log("other data");
  }
}
logicalOperators();

// ***********************************

function userRole() {
  let loggedin = true;
  let s = "Editor";

  if ((loggedin = true)) {
    if ((s = "Editor")) {
      console.log("Login success & Editor access");
    } else if ((s = "Viewer")) {
      console.log("Login success & Viewer access");
    } else {
      console.log("Login success & Other user role access");
    }
  } else {
    console.log("login failed");
  }
}
userRole();
