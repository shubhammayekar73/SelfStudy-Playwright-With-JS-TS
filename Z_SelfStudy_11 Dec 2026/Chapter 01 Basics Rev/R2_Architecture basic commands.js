console.log("Value of node version is ", process.version); // node version
console.log("system architecture is ", process.arch); // x64 or which
console.log("OS is ", process.platform); //OS value or which

// ----------------------------------

let a = process.platform;
let b = process.arch;
let c = process.version;
console.log(a, b, c);
console.log("Platform is ", a + " & Arch is", b + " & node ver is ", c);
