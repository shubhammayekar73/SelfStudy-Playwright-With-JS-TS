function switchCaseBasic() {
  let fruit = "apple";

  switch (fruit) {
    case "apple":
      console.log("This is a fruit");
      break;

    case "mango":
      console.log("This is a fruit");
      break;

    default:
      console.log("Different item");
  }
}
switchCaseBasic();

// *****************************************

function gradeCalculator() {
  let marks = 80;
  switch (true) {
    case marks >= 80 && marks <= 100:
      console.log("A grade");
      break;

    case marks >= 60 && marks <= 79:
      console.log("B grade");
      break;

    default:
      console.log("Fail");
  }
}
gradeCalculator();

// ***********************************

function SwitchGroups() {
  let statusCode = 500;
  switch (statusCode) {
    case 200:
    case 201:
      console.log("success status code");
      break;

    case 500:
      console.log("server error status code");
      break;

    default:
      console.log("different status code");
  }
}
SwitchGroups();
