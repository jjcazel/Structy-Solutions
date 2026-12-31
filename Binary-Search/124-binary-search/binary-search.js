
//O(log n) time and O(1) space where n is the length of numbers
const binarySearch = (numbers, target) => {
  let start = 0;
  let end = numbers.length - 1;

  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if (numbers[mid] === target) return mid;
    if (numbers[mid] > target) end = mid - 1;
    if (numbers[mid] < target) start = mid + 1;
  }

  return -1;
};

/**

           0  1  2   3   4   5   6   7   8
numbers = [7, 9]
                s  
              m      
             e  
target = 12

Notes:
- create a mid point by adding the start and end indices of currents window divided by 2
  - use Math.floor on the math to find the mid index
  - return -1 if target isn't found
- check if the element at the mid point is the target if it is return the index (mid). RETURN THE INDEX, not the element!
- if the target is lower rest the end to be mid - 1
- if it is higher reset start to be mid + 1 and try the algo again


**/

module.exports = {
  binarySearch,
};
