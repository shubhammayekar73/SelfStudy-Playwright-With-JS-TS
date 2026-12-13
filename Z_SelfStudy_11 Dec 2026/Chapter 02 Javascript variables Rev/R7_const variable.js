const b = 5;

try {
  console.log(a);
} catch (error) {
  console.log("Error details are : ", error.name, error.message); // Error details are :  ReferenceError Cannot access 'a' before initialization
}
const a = 10;
