const marks = 84;
let examAttempted = true;

if (examAttempted === true) {
  //way1
  if (marks >= 90 && marks <= 100) {
    console.log("A grade");
  } else if (marks >= 60 && marks <= 89) {
    console.log("B grade");
  } else if (marks >= 36 && marks <= 59) {
    console.log("C grade");
  } else {
    console.log("Fail");
  }
} else {
  console.log("Exam not attempted so no marks");
}

// way 2
switch (examAttempted === true) {
  case marks >= 90 && marks <= 100:
    console.log("A grade");
    break;
  case marks >= 60 && marks <= 89:
    console.log("B grade");
    break;
  case marks >= 36 && marks <= 59:
    console.log("C grade");
    break;

  default:
    console.log("Fail");
}
