// way 1
for (let i = 5; i >= 0; i--) {
  process.stdout.write(i + " ");
}
console.log();

// way 2

let j = 5;
while (j >= 0) {
  process.stdout.write(j + " ");
  j--;
}
console.log();

let k = 5;
do {
  process.stdout.write(k + " ");
  k--;
} while (k >= 0);
