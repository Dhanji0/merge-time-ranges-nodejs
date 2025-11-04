# Merge Time Ranges - NodeJS

This project contains a NodeJS module that merges discontinuous or overlapping time ranges based on a given threshold value.

------------------------------------------------------------

Problem Description

You are given an array of time ranges representing when a system was active.
Each range is represented as [start, end) where:

- start and end are UNIX timestamps in milliseconds.
- The range includes start and excludes end.
- Ranges may overlap, touch, or have small gaps.
- Gaps smaller than a given threshold (in milliseconds) should be treated as continuous and merged.

The goal is to merge all such time ranges into sorted, non-overlapping intervals.

------------------------------------------------------------

Function Overview

Function Name: mergeTimeRanges
File: my-module.js

NodeJS Module Signature:
/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

------------------------------------------------------------

Algorithm Steps

1. Sort the input ranges by start time.
2. Initialize a merged array with the first range.
3. Iterate through remaining ranges:
   - If current range overlaps or the gap ≤ threshold → merge them.
   - Else → push as a new separate range.
4. Return the merged, sorted ranges.

------------------------------------------------------------

Time Complexity

- Sorting: O(n log n)
- Merging: O(n)
- Total: O(n log n)

------------------------------------------------------------

Example Test Cases

Example 1:
const module = require('./my-module.js');
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

console.log(module.mergeTimeRanges(ranges, threshold));

Expected Output:
[
  [1000, 2000],
  [2500, 4100],
  [8000, 9500]
]

------------------------------------------------------------

Example 2:
const module = require('./my-module.js');
const ranges = [
  [0, 10],
  [15, 20],
  [25, 30]
];
const threshold = 4;

console.log(module.mergeTimeRanges(ranges, threshold));

Expected Output:
[
  [0, 10],
  [15, 20],
  [25, 30]
]

------------------------------------------------------------

Example 3:
const module = require('./my-module.js');
const ranges = [
  [0, 10],
  [12, 15],
  [17, 25],
  [27, 35]
];
const threshold = 3;

console.log(module.mergeTimeRanges(ranges, threshold));

Expected Output:
[
  [0, 35]
]

------------------------------------------------------------

How to Run

1. Make sure Node.js is installed on your system (check using: node -v).
2. Clone this repository:
   git clone https://github.com/dhanji0/merge-time-ranges-nodejs.git
3. Navigate into the project folder:
   cd merge-time-ranges-nodejs
4. Run the test file to execute all sample cases:
   node test.js
5. You will see the expected merged time range outputs printed in the terminal.

------------------------------------------------------------

Notes

- The solution strictly follows the provided NodeJS Module Signature.
- Uses CommonJS syntax (require, module.exports).
- No external libraries used.
- File name must remain my-module.js for compatibility with the evaluator.

------------------------------------------------------------

Author

Name: Shivam Sharma
Email: kshvamsharma08@gmail.com
