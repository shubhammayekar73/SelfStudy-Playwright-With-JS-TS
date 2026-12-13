for (let i = 0; i < 10; i++) {
  // way 1
  process.stdout.write(i + " ");
}
console.log(" ");

let j = 0; // way 2
while (j < 10) {
  process.stdout.write(j + " ");
  j++;
}
console.log(" ");

let k = 0; // way 3
do {
  // ctrl+shift+p opens code snippet config then wrote code for shortcut of this print statement, so once wrote psow then tab key then it types full statement
  process.stdout.write(k + " ");

  k++;
} while (k < 10);
