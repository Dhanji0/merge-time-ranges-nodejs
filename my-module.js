/**
 * Merges discontinuous time ranges within a given threshold.
 *
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
    // handling the case of empty or invalid input
    if (!ranges?.length)return[];
    // sorting ranges by start time (a[0]
    ranges.sort((a,b) => a[0] - b[0]);
    // initializing merged array with the first range
    const merged = [ranges[0]];
    // looping through remaining ranges
    for(let i = 1 ; i < ranges.length ; ++i){
        const prev = merged[merged.length - 1]; // last merged range
        const curr = ranges[i]; // current range
        // calculating the gap 
        const gap = curr[0] - prev[1];
        // checking if overlap or gap within threshold
        if (gap <= threshold){
            // merging ranges: extend the end if needed
            prev[1] = Math.max(prev[1], curr[1]);
        } else {
            // gap too large — push new range
            merged.push(curr);   
        }
    }
    // returning final merged list
    return merged;
}

// exporting as NodeJS module
module.exports = {
    mergeTimeRanges
};