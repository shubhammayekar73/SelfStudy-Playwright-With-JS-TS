const fruit = "almonds";

switch (true) {
  case fruit === "mango":
  case fruit === "apple":
    console.log("its a fruit");
    break;

  case fruit === "almonds":
    console.log("Almonds dryfruit");
    break;
  default:
    console.log("Other fruit");
}
