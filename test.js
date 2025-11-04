const mymodule = require('./my-module.js');

// to print exact formatting as in the docstring:
function exactformatting(arr) {
  if (!arr?.length) return "[]";
  const inner = arr
    .map(([s, e]) => `  [${s}, ${e}]`) // two-space indent
    .join(',\n');
  return '[\n' + inner + '\n]';
}


// 🧩 Example 1
const ranges1 = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold1 = 200;

console.log("Example 1 Output:\n");
console.log(exactformatting(mymodule.mergeTimeRanges(ranges1, threshold1)));
console.log("\n--------------------------------\n");

// 🧩 Example 2
const ranges2 = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold2 = 4;

console.log("Example 2 Output:\n");
console.log(exactformatting(mymodule.mergeTimeRanges(ranges2, threshold2)));
console.log("\n--------------------------------\n");

// 🧩 Example 3
const ranges3 = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold3 = 3;

console.log("Example 3 Output:\n");
console.log(exactformatting(mymodule.mergeTimeRanges(ranges3, threshold3)));
console.log("\n--------------------------------\n");