
//O(log(n)) time and O(1) space
const binarySearchIndex = (nums, target) => {
  let low = 0;
  let high = nums.length - 1;
  let finalMid;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] > target) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
    finalMid = mid;
  }

  if (nums[finalMid] < target) {
    return finalMid + 1;
  } else {
    return finalMid;
  }
};

/**

 0  1  2   3   4   5   6   7   8
[0, 6, 8, 12, 16, 19, 20, 24, 28] 
                              s
                              m
                              e
                         
target = 27

Do a binary search as usual if target is found return it's index.
Otherwise, you need to compare the element at where the mid pointer ended up and rture n
**/


module.exports = {
  binarySearchIndex,
};
